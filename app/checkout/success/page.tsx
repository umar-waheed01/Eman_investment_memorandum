"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionId = searchParams.get("session_id")
    if (sessionId) {
      // Clear cart
      localStorage.removeItem("cart")
      setLoading(false)
    } else {
      router.push("/")
    }
  }, [searchParams, router])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="animate-pulse">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <Card className="mx-auto max-w-md">
        <CardContent className="p-12 text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <h1 className="mt-4 text-3xl font-bold text-black">Order Confirmed!</h1>
          <p className="mt-2 text-gray-600">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
          <div className="mt-8 flex flex-col gap-4">
            <Button onClick={() => router.push("/shop")}>
              Continue Shopping
            </Button>
            <Button variant="outline" onClick={() => router.push("/profile")}>
              View Orders
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

