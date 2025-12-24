"use client"

import { useEffect, useState } from "react"
import { useParams, useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import Image from "next/image"
import { IProduct } from "@/models/Product"

export default function TryOnPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const { data: session } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [product, setProduct] = useState<IProduct | null>(null)
  const [loading, setLoading] = useState(true)
  const size = searchParams.get("size")

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin")
      return
    }
    fetchProduct()
  }, [session, router, params.id])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`)
      if (!response.ok) {
        throw new Error("Product not found")
      }
      const data = await response.json()
      setProduct(data)
    } catch (error) {
      console.error("Error fetching product:", error)
      toast({
        title: "Error",
        description: "Failed to load product",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="animate-pulse">Loading...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <p>Product not found</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold text-black">Virtual Try-On</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h2 className="mb-4 text-2xl font-semibold text-black">
              {product.name}
            </h2>
            {product.imageURLs && product.imageURLs[0] && (
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={product.imageURLs[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4 text-xl font-semibold text-black">
              Virtual Try-On Preview
            </h3>
            <div className="mb-6 rounded-xl bg-gray-100 p-12 text-center">
              <p className="text-gray-600">
                Virtual try-on preview will appear here
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Size: {size || "Not selected"}
              </p>
            </div>

            <div className="space-y-4 rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> This is a mock implementation. In production,
                this would integrate with PICTOFiT or 3DLOOK SDK to show the product
                virtually on your avatar.
              </p>
            </div>

            <div className="mt-6 flex gap-4">
              <Button
                onClick={() => router.push(`/shop/${params.id}`)}
                variant="outline"
                className="flex-1"
              >
                Back to Product
              </Button>
              <Button
                onClick={() => router.push("/shop")}
                className="flex-1"
              >
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

