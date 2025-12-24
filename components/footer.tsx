import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-black">EMAN</h3>
            <p className="text-sm text-gray-600">
              The Apple of Fashion. Redefining how you shop.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-black">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/shop?category=men" className="hover:text-black">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/shop?category=women" className="hover:text-black">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/shop?category=unisex" className="hover:text-black">
                  Unisex
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-black">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/about" className="hover:text-black">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-black">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-black">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/privacy" className="hover:text-black">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-black">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Eman. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

