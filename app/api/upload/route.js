
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

export const runtime = "nodejs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get("image");

        // Validate image
        if (!file || typeof file === "string") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please select an image."
                },
                { status: 400 }
            );
        }

        // Validate image type
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Only JPG, PNG and WebP are allowed."
                },
                { status: 400 }
            );
        }

        // Validate image size
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Image size must be below 5 MB."
                },
                { status: 400 }
            );
        }

        // Convert image to buffer
        const buffer = Buffer.from(
            await file.arrayBuffer()
        );

        // Upload image to Cloudinary
        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: "myshop/products",
                    resource_type: "image",
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            ).end(buffer);
        });

        // Return permanent image URL
        return NextResponse.json({
            success: true,
            message: "Image uploaded successfully!",
            imageUrl: uploadResult.secure_url,
        });

    } catch (error) {
        console.error("Cloudinary Upload Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Image upload failed."
            },
            { status: 500 }
        );
    }
}
