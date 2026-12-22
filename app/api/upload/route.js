
import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get("image");

        if (!file || typeof file === "string") {
            return NextResponse.json(
                { message: "Please select an image." },
                { status: 400 }
            );
        }

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                { message: "Only JPG, PNG and WebP are allowed." },
                { status: 400 }
            );
        }

        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                { message: "Image size must be below 5 MB." },
                { status: 400 }
            );
        }

        const extension = {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/webp": ".webp",
        }[file.type];

        const fileName = `${randomUUID()}${extension}`;

        const directory = path.join(process.cwd(), "public", "uploads");

        await mkdir(directory, { recursive: true });

        const buffer = Buffer.from(await file.arrayBuffer());

        await writeFile(path.join(directory, fileName), buffer);

        return NextResponse.json({
            success: true,
            imageUrl: `/uploads/${fileName}`,
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: "Image upload failed." },
            { status: 500 }
        );
    }
}
