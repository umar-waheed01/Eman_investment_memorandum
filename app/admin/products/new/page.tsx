"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { Textarea } from "@/components/ui/textarea"

export default function NewProductPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "unisex",
    sizeOptions: [] as string[],
    imageURLs: [] as string[],
    stock: {} as Record<string, number>,
  })
  const [newSize, setNewSize] = useState("")
  const [newImageURL, setNewImageURL] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          stock: formData.sizeOptions.reduce((acc, size) => {
            acc[size] = formData.stock[size] || 0
            return acc
          }, {} as Record<string, number>),
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create product")
      }

      toast({
        title: "Success",
        description: "Product created successfully",
      })

      router.push("/admin")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create product",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const addSize = () => {
    if (newSize && !formData.sizeOptions.includes(newSize)) {
      setFormData({
        ...formData,
        sizeOptions: [...formData.sizeOptions, newSize],
      })
      setNewSize("")
    }
  }

  const removeSize = (size: string) => {
    setFormData({
      ...formData,
      sizeOptions: formData.sizeOptions.filter((s) => s !== size),
      stock: Object.fromEntries(
        Object.entries(formData.stock).filter(([s]) => s !== size)
      ),
    })
  }

  const addImageURL = () => {
    if (newImageURL && !formData.imageURLs.includes(newImageURL)) {
      setFormData({
        ...formData,
        imageURLs: [...formData.imageURLs, newImageURL],
      })
      setNewImageURL("")
    }
  }

  const removeImageURL = (url: string) => {
    setFormData({
      ...formData,
      imageURLs: formData.imageURLs.filter((u) => u !== url),
    })
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold text-black">New Product</h1>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price">Price (£)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="men">Men</SelectItem>
                    <SelectItem value="women">Women</SelectItem>
                    <SelectItem value="unisex">Unisex</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Size Options</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  value={newSize}
                  onChange={(e) => setNewSize(e.target.value)}
                  placeholder="e.g., S, M, L, XL"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addSize()
                    }
                  }}
                />
                <Button type="button" onClick={addSize} variant="outline">
                  Add
                </Button>
              </div>
              {formData.sizeOptions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.sizeOptions.map((size) => (
                    <div
                      key={size}
                      className="flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-3 py-1"
                    >
                      <span>{size}</span>
                      <Input
                        type="number"
                        placeholder="Stock"
                        className="h-8 w-20"
                        value={formData.stock[size] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            stock: {
                              ...formData.stock,
                              [size]: parseInt(e.target.value) || 0,
                            },
                          })
                        }
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSize(size)}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <Label>Image URLs</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  value={newImageURL}
                  onChange={(e) => setNewImageURL(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addImageURL()
                    }
                  }}
                />
                <Button type="button" onClick={addImageURL} variant="outline">
                  Add
                </Button>
              </div>
              {formData.imageURLs.length > 0 && (
                <div className="mt-2 space-y-2">
                  {formData.imageURLs.map((url, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white p-2"
                    >
                      <span className="flex-1 truncate text-sm">{url}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeImageURL(url)}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Product"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/admin")}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}

