"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { IProduct } from "@/models/Product"
import { ShoppingBag, Heart } from "lucide-react"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const { toast } = useToast()
  const [product, setProduct] = useState<IProduct | null>(null)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedImage, setSelectedImage] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchProduct()
    }
  }, [params.id])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`)
      if (!response.ok) {
        throw new Error("Product not found")
      }
      const data = await response.json()
      setProduct(data)
      if (data.sizeOptions && data.sizeOptions.length > 0) {
        setSelectedSize(data.sizeOptions[0])
      }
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

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        variant: "destructive",
      })
      return
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const existingItem = cart.find(
      (item: any) => item.productId === product?._id && item.size === selectedSize
    )

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({
        productId: product?._id,
        name: product?.name,
        price: product?.price,
        image: product?.imageURLs?.[0],
        size: selectedSize,
        quantity: 1,
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    toast({
      title: "Added to cart",
      description: `${product?.name} has been added to your cart`,
    })
  }

  const handleTryOn = () => {
    if (!session) {
      toast({
        title: "Sign in required",
        description: "Please sign in to use virtual try-on",
        variant: "destructive",
      })
      router.push("/auth/signin")
      return
    }

    router.push(`/try-on/${params.id}?size=${selectedSize}`)
  }

  const handleAddToWardrobe = async () => {
    if (!session) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save items to your wardrobe",
        variant: "destructive",
      })
      router.push("/auth/signin")
      return
    }

    try {
      const response = await fetch("/api/user/wardrobe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product._id }),
      })

      if (response.ok) {
        toast({
          title: "Added to wardrobe",
          description: `${product.name} has been saved to your wardrobe`,
        })
      } else {
        throw new Error("Failed to add to wardrobe")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add to wardrobe",
        variant: "destructive",
      })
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
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-gray-200">
            {product.imageURLs && product.imageURLs[selectedImage] ? (
              <Image
                src={product.imageURLs[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gray-100">
                <span className="text-gray-400">No Image</span>
              </div>
            )}
          </div>
          {product.imageURLs && product.imageURLs.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.imageURLs.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImage === index
                      ? "border-black"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <Image
                    src={url}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="mb-2 text-4xl font-bold text-black">{product.name}</h1>
            <p className="text-2xl font-semibold text-black">£{product.price.toFixed(2)}</p>
          </div>

          <div>
            <p className="text-gray-600">{product.description}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Size
              </label>
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a size" />
                </SelectTrigger>
                <SelectContent>
                  {product.sizeOptions?.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1"
                  size="lg"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                {session && (
                  <Button
                    onClick={handleTryOn}
                    variant="outline"
                    size="lg"
                    className="flex-1"
                  >
                    Try On
                  </Button>
                )}
              </div>
              {session && (
                <Button
                  onClick={handleAddToWardrobe}
                  variant="ghost"
                  size="lg"
                  className="w-full"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Save to Wardrobe
                </Button>
              )}
            </div>

            {!session && (
              <p className="text-sm text-gray-600">
                <button
                  onClick={() => router.push("/auth/signin")}
                  className="font-medium text-black hover:underline"
                >
                  Sign in
                </button>{" "}
                to use virtual try-on
              </p>
            )}
          </div>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-black">
                Product Details
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <strong>Category:</strong> {product.category}
                </li>
                <li>
                  <strong>Available Sizes:</strong> {product.sizeOptions?.join(", ")}
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

