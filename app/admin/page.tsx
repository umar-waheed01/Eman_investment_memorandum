"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IProduct } from "@/models/Product"
import { IOrder } from "@/models/Order"
import Link from "next/link"

export default function AdminDashboard() {
  const { data: session } = useSession()
  const router = useRouter()
  const [products, setProducts] = useState<IProduct[]>([])
  const [orders, setOrders] = useState<IOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin")
      return
    }
    if (session.user?.role !== "admin") {
      router.push("/")
      return
    }
    fetchData()
  }, [session, router])

  const fetchData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/admin/orders"),
      ])

      if (productsRes.ok) {
        const productsData = await productsRes.json()
        setProducts(productsData)
      }

      if (ordersRes.ok) {
        const ordersData = await ordersRes.json()
        setOrders(ordersData)
      }
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!session || session.user?.role !== "admin") {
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
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-black">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage products and orders</p>
        </div>
        <Link href="/admin/products/new">
          <Button>Add New Product</Button>
        </Link>
      </div>

      <Tabs defaultValue="products" className="space-y-6">
        <TabsList>
          <TabsTrigger value="products">Products ({products.length})</TabsTrigger>
          <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          {products.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-gray-600">No products found</p>
                <Link href="/admin/products/new">
                  <Button className="mt-4">Add Your First Product</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Card key={product._id.toString()}>
                  <CardHeader>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">
                      £{product.price.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600 capitalize">
                      {product.category}
                    </p>
                    <div className="flex gap-2">
                      <Link href={`/admin/products/${product._id}`}>
                        <Button variant="outline" size="sm" className="flex-1">
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={async () => {
                          if (
                            confirm(
                              "Are you sure you want to delete this product?"
                            )
                          ) {
                            try {
                              const response = await fetch(
                                `/api/products/${product._id}`,
                                { method: "DELETE" }
                              )
                              if (response.ok) {
                                fetchData()
                              }
                            } catch (error) {
                              console.error("Error deleting product:", error)
                            }
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          {orders.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-gray-600">No orders found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order._id.toString()}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-black">
                          Order #{order._id.toString().slice(-8)}
                        </p>
                        <p className="text-sm text-gray-600">
                          £{order.totalAmount.toFixed(2)} •{" "}
                          <span className="capitalize">{order.status}</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <select
                          value={order.status}
                          onChange={async (e) => {
                            try {
                              const response = await fetch(
                                `/api/admin/orders/${order._id}`,
                                {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({
                                    status: e.target.value,
                                  }),
                                }
                              )
                              if (response.ok) {
                                fetchData()
                              }
                            } catch (error) {
                              console.error("Error updating order:", error)
                            }
                          }}
                          className="rounded-xl border-2 border-gray-200 px-3 py-2 text-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

