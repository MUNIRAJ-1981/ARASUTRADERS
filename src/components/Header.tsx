import { Link } from '@tanstack/react-router'
import { useIdentity } from '../lib/identity-context'
import { ShoppingCart } from 'lucide-react'

export function Header() {
  const { user, ready, logout } = useIdentity()

  return (
    <header className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-green-700">
          herbal vedha
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/" className="text-gray-600 hover:text-green-700 font-medium">
            Products
          </Link>
          <Link to="/cart" className="text-gray-600 hover:text-green-700 font-medium flex items-center gap-1">
            <ShoppingCart size={18} /> Cart
          </Link>
          
          {ready && (
            <>
              {user ? (
                <>
                  <Link to="/orders" className="text-gray-600 hover:text-green-700 font-medium">
                    My Orders
                  </Link>
                  {user.roles?.includes('admin') && (
                    <Link to="/admin" className="text-gray-600 hover:text-green-700 font-medium">
                      Admin
                    </Link>
                  )}
                  <button 
                    onClick={() => logout()}
                    className="text-gray-600 hover:text-green-700 font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="text-gray-600 hover:text-green-700 font-medium">
                  Login / Register
                </Link>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
