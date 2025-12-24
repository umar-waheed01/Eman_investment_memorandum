"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { IProduct } from "@/models/Product"
import { Sparkles } from "lucide-react"

export default function WardrobePage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [wardrobe, setWardrobe] = useState<IProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin")
      return
    }
    fetchWardrobe()
  }, [session, router])

  const fetchWardrobe = async () => {
    try {
      const response = await fetch("/api/user/wardrobe")
      if (response.ok) {
        const data = await response.json()
        setWardrobe(data)
      }
    } catch (error) {
      console.error("Error fetching wardrobe:", error)
    } finally {
      setLoading(false)
    }
  }

  const removeFromWardrobe = async (productId: string) => {
    try {
      const response = await fetch(`/api/user/wardrobe/${productId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setWardrobe(wardrobe.filter((p) => p._id.toString() !== productId))
        toast({
          title: "Removed",
          description: "Item removed from wardrobe",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove item",
        variant: "destructive",
      })
    }
  }

  if (!session) {
    return null
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="animate-pulse">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-black">My Wardrobe</h1>
        <p className="text-gray-600">Your saved outfits and favorites</p>
      </div>

      {wardrobe.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Sparkles className="mx-auto h-16 w-16 text-gray-400" />
            <h2 className="mt-4 text-2xl font-bold text-black">
              Your wardrobe is empty
            </h2>
            <p className="mt-2 text-gray-600">
              Start adding items to your wardrobe
            </p>
            <Button className="mt-6" onClick={() => router.push("/shop")}>
              Browse Shop
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="mb-6 rounded-xl bg-gray-50 p-6">
            <h3 className="mb-2 text-lg font-semibold text-black">
              AI Stylist Recommendations
            </h3>
            <p className="text-sm text-gray-600">
              Based on your wardrobe, we recommend mixing and matching these items
              for a complete look. (Mock implementation - AI styling coming soon)
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {wardrobe.map((product) => (
              <Card key={product._id.toString()} className="group">
                <Link href={`/shop/${product._id}`}>
                  <div className="relative aspect-square overflow-hidden rounded-t-2xl">
                    {product.imageURLs && product.imageURLs[0] ? (
                      <Image
                        src={product.imageURLs[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gray-100">
                        <span className="text-gray-400">No Image</span>
                      </div>
                    )}
                  </div>
                </Link>
                <CardContent className="p-6">
                  <Link href={`/shop/${product._id}`}>
                    <h3 className="mb-2 text-lg font-semibold text-black">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mb-4 text-sm text-gray-600">
                    £{product.price.toFixed(2)}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromWardrobe(product._id.toString())}
                    className="w-full"
                  >
                    Remove from Wardrobe
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

