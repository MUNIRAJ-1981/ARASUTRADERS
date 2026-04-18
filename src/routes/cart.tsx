import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useCart } from '../lib/cart-context'
import { Trash2, ShoppingBag } from 'lucide-react'
import { useIdentity } from '../lib/identity-context'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { items, removeItem, clearCart, total } = useCart()
  const { user } = useIdentity()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (!user) {
      navigate({ to: '/login' })
      return
    }
    navigate({ to: '/checkout/qr' })
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-500">
        <ShoppingBag size={64} className="mb-4 text-gray-300" />
        <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
        <p className="mb-6">Browse our products to find something you like.</p>
        <Link to="/" className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition">
          Go Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-green-900">Your Cart</h1>
      
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden mb-6">
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.productId} className="flex items-center justify-between p-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                <p className="text-gray-500">Qty: {item.quantity} x ${item.price}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-xl font-bold">${(item.quantity * item.price).toLocaleString()}</div>
                <button 
                  onClick={() => removeItem(item.productId)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between bg-gray-50 p-6 rounded-xl border mb-8">
        <div>
          <span className="text-gray-600 mr-2">Total Amount (No Tax):</span>
          <span className="text-3xl font-bold text-gray-900">${total.toLocaleString()}</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={clearCart}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-medium transition"
          >
            Clear Cart
          </button>
          <button 
            onClick={handleCheckout}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition"
          >
            Checkout & Pay
          </button>
        </div>
      </div>
    </div>
  )
}
