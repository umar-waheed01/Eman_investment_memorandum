import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import Product from "@/models/Product"

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const user = await User.findById(session.user.id).populate("wardrobe")
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(user.wardrobe)
  } catch (error: any) {
    console.error("Error fetching wardrobe:", error)
    return NextResponse.json(
      { error: "Failed to fetch wardrobe" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const { productId } = await request.json()

    const user = await User.findByIdAndUpdate(
      session.user.id,
      { $addToSet: { wardrobe: productId } },
      { new: true }
    )

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Added to wardrobe" })
  } catch (error: any) {
    console.error("Error adding to wardrobe:", error)
    return NextResponse.json(
      { error: "Failed to add to wardrobe" },
      { status: 500 }
    )
  }
}

