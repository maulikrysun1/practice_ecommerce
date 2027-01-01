
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/user";
import { verifySession } from "@/lib/session";

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("session")?.value;

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Not logged in"
                },
                { status: 401 }
            );
        }

        const userId = await verifySession(token);

        if (!userId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid or expired session"
                },
                { status: 401 }
            );
        }

        await connectDB();

        const user = await User.findById(userId).select(
            "_id username email isVerified isAdmin"
        );

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found"
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            user: {
                id: user._id.toString(),
                username: user.username,
                email: user.email,
                isVerified: user.isVerified,
                isAdmin: user.isAdmin
            }
        });

    } catch (error) {
        console.error("Get Current User API Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong"
            },
            { status: 500 }
        );
    }
}
