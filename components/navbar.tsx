"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { ShoppingBag, User, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function Navbar() {
  const { data: session } = useSession()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-black">EMAN</span>
          </Link>

          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/shop"
              className="text-sm font-medium text-black transition-colors hover:text-gray-600"
            >
              Shop
            </Link>
            {session && (
              <>
                <Link
                  href="/wardrobe"
                  className="text-sm font-medium text-black transition-colors hover:text-gray-600"
                >
                  Wardrobe
                </Link>
                <Link
                  href="/profile"
                  className="text-sm font-medium text-black transition-colors hover:text-gray-600"
                >
                  Profile
                </Link>
              </>
            )}
            {session?.user?.role === "admin" && (
              <Link
                href="/admin"
                className="text-sm font-medium text-black transition-colors hover:text-gray-600"
              >
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <ShoppingBag className="h-5 w-5" />
              </Button>
            </Link>

            {session ? (
              <div className="flex items-center space-x-2">
                <Link href="/profile">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="hidden sm:flex"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="hidden sm:flex sm:items-center sm:space-x-2">
                <Button
                  variant="ghost"
                  onClick={() => router.push("/auth/signin")}
                >
                  Sign In
                </Button>
                <Button onClick={() => router.push("/auth/signin")}>
                  Get Started
                </Button>
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-gray-200 py-4 md:hidden">
            <div className="flex flex-col space-y-4">
              <Link
                href="/shop"
                className="text-sm font-medium text-black"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              {session && (
                <>
                  <Link
                    href="/wardrobe"
                    className="text-sm font-medium text-black"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Wardrobe
                  </Link>
                  <Link
                    href="/profile"
                    className="text-sm font-medium text-black"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Profile
                  </Link>
                </>
              )}
              {session?.user?.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-sm font-medium text-black"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </Link>
              )}
              {!session && (
                <div className="flex flex-col space-y-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      router.push("/auth/signin")
                      setMobileMenuOpen(false)
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => {
                      router.push("/auth/signin")
                      setMobileMenuOpen(false)
                    }}
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

