import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useCart } from '../../lib/cart-context'
import { useIdentity } from '../../lib/identity-context'
import { createOrder } from '../../lib/server-functions'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/qr')({
  component: CheckoutQRPage,
})

function CheckoutQRPage() {
  const { items, total, clearCart } = useCart()
  const { user } = useIdentity()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'pending' | 'success'>('pending')
  const [loading, setLoading] = useState(false)

  if (!user || items.length === 0) {
    return <div className="p-8 text-center">Invalid session or empty cart</div>
  }

  const handleConfirmPayment = async () => {
    setLoading(true)
    try {
      await createOrder({ data: { items, total } })
      clearCart()
      setStatus('success')
    } catch (e) {
      console.error(e)
      alert('Failed to create order')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'success') {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center bg-white rounded-xl shadow-sm border mt-12">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-6" />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-8">Thank you for your order. Your items will be processed shortly.</p>
        <button 
          onClick={() => navigate({ to: '/orders' })}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium"
        >
          View Order History
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-8 mt-12">
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden p-12 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Pay Bill</h1>
        <p className="text-gray-500 mb-12">Scan the QR code to complete your payment of <strong className="text-gray-900">${total.toLocaleString()}</strong></p>
        
        <div className="w-64 h-64 bg-gray-100 flex items-center justify-center rounded-xl mb-12 border-2 border-dashed border-gray-300 relative overflow-hidden">
          {/* Fake QR Code Pattern */}
          <div className="absolute inset-4 grid grid-cols-8 grid-rows-8 gap-1 opacity-20">
            {Array.from({length: 64}).map((_, i) => (
              <div key={i} className={`bg-black ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`} />
            ))}
          </div>
          <div className="z-10 bg-white p-2 rounded-lg text-sm font-mono border">herbal vedha pay</div>
        </div>

        <button
          onClick={handleConfirmPayment}
          disabled={loading}
          className="w-full max-w-sm bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-md transition disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Simulate Payment Success'}
        </button>
      </div>
    </div>
  )
}
