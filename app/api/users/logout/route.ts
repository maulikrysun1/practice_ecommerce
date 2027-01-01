
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        const cookieStore = await cookies();

        cookieStore.set("session", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0
        });

        return NextResponse.json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        console.error("Logout API Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Logout failed"
            },
            { status: 500 }
        );
    }
}
