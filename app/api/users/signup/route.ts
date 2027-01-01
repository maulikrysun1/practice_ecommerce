
import { sendEmail } from "@/app/helpers/mailer.js";
import connectDB from "@/lib/db";
import User from "@/models/user";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: NextRequest) {
    try {
        // 1. Connect to MongoDB
        await connectDB();

        // 2. Get registration details
        const { username, email, password } = await req.json();

        // 3. Validate required fields
        if (!username?.trim() || !email?.trim() || !password) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // 4. Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // 5. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return NextResponse.json(
                { error: "Invalid email address" },
                { status: 400 }
            );
        }

        // 6. Validate password
        if (password.length < 8) {
            return NextResponse.json(
                { error: "Password must be at least 8 characters" },
                { status: 400 }
            );
        }

        // 7. Check existing user
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 409 }
            );
        }

        // 8. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 9. Create user
        const newUser = new User({
            username: username.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        // 10. Save user
        await newUser.save();

        // 11. Send verification email
        await sendEmail(
            normalizedEmail,
            "verify",
            newUser._id.toString()
        );

        // 12. Return success response
        return NextResponse.json(
            {
                message: "User created successfully. Verification email sent.",
                success: true
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Signup API Error:", error);

        return NextResponse.json(
            {
                error: error instanceof Error ? error.message : String(error)
            },
            { status: 500 }
        );
    }
}
