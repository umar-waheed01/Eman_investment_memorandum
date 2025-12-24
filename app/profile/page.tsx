"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { User, Camera } from "lucide-react"

export default function ProfilePage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [avatarData, setAvatarData] = useState({
    height: "",
    weight: "",
    chest: "",
    waist: "",
    hips: "",
  })

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin")
      return
    }
    fetchProfile()
  }, [session, router])

  const fetchProfile = async () => {
    try {
      const response = await fetch("/api/user/profile")
      if (response.ok) {
        const data = await response.json()
        if (data.avatarData?.bodyData) {
          setAvatarData({
            height: data.avatarData.bodyData.height?.toString() || "",
            weight: data.avatarData.bodyData.weight?.toString() || "",
            chest: data.avatarData.bodyData.measurements?.chest?.toString() || "",
            waist: data.avatarData.bodyData.measurements?.waist?.toString() || "",
            hips: data.avatarData.bodyData.measurements?.hips?.toString() || "",
          })
        }
      }
    } catch (error) {
      console.error("Error fetching profile:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/user/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bodyData: {
            height: parseFloat(avatarData.height) || undefined,
            weight: parseFloat(avatarData.weight) || undefined,
            measurements: {
              chest: parseFloat(avatarData.chest) || undefined,
              waist: parseFloat(avatarData.waist) || undefined,
              hips: parseFloat(avatarData.hips) || undefined,
            },
          },
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to save avatar data")
      }

      toast({
        title: "Success",
        description: "Avatar data saved successfully",
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save avatar data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading && !session) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold text-black">Profile</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Name</Label>
              <p className="text-sm font-medium text-black">{session?.user?.name}</p>
            </div>
            <div>
              <Label>Email</Label>
              <p className="text-sm font-medium text-black">{session?.user?.email}</p>
            </div>
            {session?.user?.role === "admin" && (
              <div>
                <Label>Role</Label>
                <p className="text-sm font-medium text-black capitalize">
                  {session.user.role}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Avatar & Measurements</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={avatarData.height}
                    onChange={(e) =>
                      setAvatarData({ ...avatarData, height: e.target.value })
                    }
                    placeholder="170"
                  />
                </div>
                <div>
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={avatarData.weight}
                    onChange={(e) =>
                      setAvatarData({ ...avatarData, weight: e.target.value })
                    }
                    placeholder="70"
                  />
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-semibold text-black">
                  Body Measurements (cm)
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="chest">Chest</Label>
                    <Input
                      id="chest"
                      type="number"
                      value={avatarData.chest}
                      onChange={(e) =>
                        setAvatarData({ ...avatarData, chest: e.target.value })
                      }
                      placeholder="90"
                    />
                  </div>
                  <div>
                    <Label htmlFor="waist">Waist</Label>
                    <Input
                      id="waist"
                      type="number"
                      value={avatarData.waist}
                      onChange={(e) =>
                        setAvatarData({ ...avatarData, waist: e.target.value })
                      }
                      placeholder="75"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hips">Hips</Label>
                    <Input
                      id="hips"
                      type="number"
                      value={avatarData.hips}
                      onChange={(e) =>
                        setAvatarData({ ...avatarData, hips: e.target.value })
                      }
                      placeholder="95"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Measurements"}
              </Button>
            </form>

            <div className="mt-8">
              <Button
                variant="outline"
                onClick={() => router.push("/profile/avatar")}
                className="w-full"
              >
                <Camera className="mr-2 h-4 w-4" />
                Create Avatar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

