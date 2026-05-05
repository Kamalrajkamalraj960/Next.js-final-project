import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

export async function PUT(req: Request) {
    try {
        await connectToDatabase();

        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { name } = await req.json();
        const trimmedName = name?.trim();

        if (!trimmedName || trimmedName.length < 2) {
            return NextResponse.json(
                { message: "Valid name is required" },
                { status: 400 }
            );
        }

        const updatedUser = await User.findByIdAndUpdate(
            session.user.id,
            { name: trimmedName },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                message: "Profile updated successfully",
                user: updatedUser,
            },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("UPDATE USER ERROR:", error);

        return NextResponse.json(
            {
                message: "Failed to update user",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
