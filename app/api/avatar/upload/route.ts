import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      )
    }

    // In production, upload to Cloudinary or similar service
    // For now, return a mock URL
    // TODO: Integrate with Cloudinary
    const mockImageURL = `https://via.placeholder.com/400?text=Avatar+${Date.now()}`

    return NextResponse.json({
      imageURL: mockImageURL,
      message: "File uploaded successfully (mock)",
    })
  } catch (error: any) {
    console.error("Error uploading avatar:", error)
    return NextResponse.json(
      { error: "Failed to upload avatar" },
      { status: 500 }
    )
  }
}

