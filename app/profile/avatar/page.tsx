"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { Upload } from "lucide-react"

export default function AvatarCreationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      // In production, upload to Cloudinary or similar service
      // For now, we'll use a mock endpoint
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/avatar/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to upload image")
      }

      const { imageURL } = await response.json()

      // Save avatar URL to user profile
      const saveResponse = await fetch("/api/user/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageURL }),
      })

      if (!saveResponse.ok) {
        throw new Error("Failed to save avatar")
      }

      toast({
        title: "Success",
        description: "Avatar created successfully!",
      })

      router.push("/profile")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create avatar",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold text-black">Create Your Avatar</h1>

      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Upload Your Photo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="avatar-upload">Selfie Photo</Label>
            <div className="mt-2 flex items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 p-8">
              <div className="text-center">
                {preview ? (
                  <div className="space-y-4">
                    <img
                      src={preview}
                      alt="Preview"
                      className="mx-auto h-48 w-48 rounded-full object-cover"
                    />
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFile(null)
                        setPreview(null)
                      }}
                    >
                      Change Photo
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div>
                      <Label
                        htmlFor="avatar-upload"
                        className="cursor-pointer"
                      >
                        <span className="text-sm font-medium text-black">
                          Click to upload
                        </span>
                        <Input
                          id="avatar-upload"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                      </Label>
                      <p className="text-xs text-gray-500">
                        PNG, JPG up to 10MB
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-600">
              <strong>Note:</strong> This is a mock implementation. In production,
              this would integrate with PICTOFiT or 3DLOOK SDK for virtual try-on
              avatar generation.
            </p>
          </div>

          {file && (
            <Button
              onClick={handleUpload}
              className="w-full"
              size="lg"
              disabled={loading}
            >
              {loading ? "Creating Avatar..." : "Create Avatar"}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

