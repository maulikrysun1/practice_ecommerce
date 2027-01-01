
import connectDB from "@/lib/db";
import User from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const userId = req.nextUrl.searchParams.get("id");

        if (!userId) {
            return NextResponse.json(
                { error: "User ID is required" },
                { status: 400 }
            );
        }

        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        if (user.isVerified) {
            return NextResponse.json(
                { message: "Email is already verified" },
                { status: 200 }
            );
        }

        user.isVerified = true;
        await user.save();

        return NextResponse.redirect(
            new URL("/login?verified=true", req.url)
        );

    } catch (error) {
        console.error("Email Verification Error:", error);

        return NextResponse.json(
            { error: "Email verification failed" },
            { status: 500 }
        );
    }
}
