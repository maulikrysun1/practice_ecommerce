
import { createSession } from "@/lib/session";
import { cookies } from "next/headers";
import connectDB from "@/lib/db";
import User from "@/models/user";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email and password are required"
                },
                { status: 400 }
            );
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password"
                },
                { status: 401 }
            );
        }

        if (!user.isVerified) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please verify your email first"
                },
                { status: 403 }
            );
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password"
                },
                { status: 401 }
            );
        }

        // Create login session
        const token = await createSession(user._id.toString());

        // Save session in HTTP-only cookie
        const cookieStore = await cookies();

        cookieStore.set("session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7
        });

        return NextResponse.json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id.toString(),
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login API Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong"
            },
            { status: 500 }
        );
    }
}
