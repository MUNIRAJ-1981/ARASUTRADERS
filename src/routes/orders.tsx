import { createFileRoute, redirect } from '@tanstack/react-router'
import { fetchMyOrders } from '../lib/server-functions'
import { getServerUser } from '../lib/auth'

export const Route = createFileRoute('/orders')({
  beforeLoad: async () => {
    const user = await getServerUser()
    if (!user) throw redirect({ to: '/login' })
    return { user }
  },
  loader: async () => {
    const orders = await fetchMyOrders()
    return { orders }
  },
  component: OrdersPage,
})

function OrdersPage() {
  const { orders } = Route.useLoaderData()

  if (orders.length === 0) {
    return (
      <div className="p-12 text-center text-gray-500">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">No Orders Found</h2>
        <p>You haven't placed any orders yet.</p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-green-900 mb-8">My Orders</h1>
      
      <div className="space-y-6">
        {orders.map((order: any) => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Order #{order.id}</p>
                <p className="font-medium">{new Date(order.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-1">
                  {order.status}
                </span>
                <p className="font-bold text-lg">${order.total.toLocaleString()}</p>
              </div>
            </div>
            
            <ul className="space-y-2">
              {order.items.map((item: any) => (
                <li key={item.productId} className="flex justify-between text-sm text-gray-700">
                  <span>{item.quantity} x {item.name}</span>
                  <span>${(item.quantity * item.price).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
