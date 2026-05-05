import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export const runtime = "nodejs"; // ✅ IMPORTANT (fixes edge issues)

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const image = body.image;

        if (!image) {
            return NextResponse.json(
                { message: "Image is required" },
                { status: 400 }
            );
        }

        // ✅ Upload to Cloudinary
        const upload = await cloudinary.uploader.upload(image, {
            folder: "expense-app",
            resource_type: "image",
        });

        return NextResponse.json(
            { url: upload.secure_url },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("UPLOAD ERROR:", error); // 👈 CHECK TERMINAL

        return NextResponse.json(
            {
                message: "Upload failed",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
