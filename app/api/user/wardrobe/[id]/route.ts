import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import User from "@/models/User"

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const user = await User.findByIdAndUpdate(
      session.user.id,
      { $pull: { wardrobe: params.id } },
      { new: true }
    )

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Removed from wardrobe" })
  } catch (error: any) {
    console.error("Error removing from wardrobe:", error)
    return NextResponse.json(
      { error: "Failed to remove from wardrobe" },
      { status: 500 }
    )
  }
}

