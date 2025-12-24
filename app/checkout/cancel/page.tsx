"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { XCircle } from "lucide-react"

export default function CheckoutCancelPage() {
  const router = useRouter()

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <Card className="mx-auto max-w-md">
        <CardContent className="p-12 text-center">
          <XCircle className="mx-auto h-16 w-16 text-red-500" />
          <h1 className="mt-4 text-3xl font-bold text-black">Payment Cancelled</h1>
          <p className="mt-2 text-gray-600">
            Your payment was cancelled. No charges were made.
          </p>
          <div className="mt-8 flex flex-col gap-4">
            <Button onClick={() => router.push("/cart")}>
              Return to Cart
            </Button>
            <Button variant="outline" onClick={() => router.push("/shop")}>
              Continue Shopping
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

