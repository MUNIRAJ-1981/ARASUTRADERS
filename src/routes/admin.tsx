import { createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { fetchProducts, fetchAllOrders, createProduct, deleteProduct } from '../lib/server-functions'
import { getServerUser } from '../lib/auth'
import { useState } from 'react'

export const Route = createFileRoute('/admin')({
  beforeLoad: async () => {
    const user = await getServerUser()
    if (!user) throw redirect({ to: '/login' })
    if (!user.roles?.includes('admin')) throw redirect({ to: '/' })
    return { user }
  },
  loader: async () => {
    const products = await fetchProducts()
    const orders = await fetchAllOrders()
    return { products, orders }
  },
  component: AdminPage,
})

function AdminPage() {
  const { products, orders } = Route.useLoaderData()
  const router = useRouter()
  const [tab, setTab] = useState<'products' | 'orders' | 'report'>('products')

  // Form states
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createProduct({ data: { name, description: desc, price: Number(price), image } })
      setName('')
      setDesc('')
      setPrice('')
      setImage('')
      router.invalidate()
    } catch (err) {
      alert('Failed to add product')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    try {
      await deleteProduct({ data: { id } })
      router.invalidate()
    } catch (err) {
      alert('Failed to delete product')
    }
  }

  // Monthly sales logic
  const monthlySales = orders.reduce((acc: Record<string, number>, order: typeof orders[0]) => {
    if (order.status !== 'completed' && order.status !== 'pending') return acc
    const month = order.date.substring(0, 7) // YYYY-MM
    acc[month] = (acc[month] || 0) + order.total
    return acc
  }, {} as Record<string, number>)

  const sortedMonths = Object.keys(monthlySales).sort((a, b) => b.localeCompare(a))

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-green-900 mb-8">Admin Dashboard</h1>

      <div className="flex border-b mb-8">
        <button 
          onClick={() => setTab('products')} 
          className={`py-3 px-6 font-medium text-lg ${tab === 'products' ? 'border-b-2 border-green-600 text-green-800' : 'text-gray-500 hover:text-gray-800'}`}
        >
          Manage Products
        </button>
        <button 
          onClick={() => setTab('orders')} 
          className={`py-3 px-6 font-medium text-lg ${tab === 'orders' ? 'border-b-2 border-green-600 text-green-800' : 'text-gray-500 hover:text-gray-800'}`}
        >
          Orders
        </button>
        <button 
          onClick={() => setTab('report')} 
          className={`py-3 px-6 font-medium text-lg ${tab === 'report' ? 'border-b-2 border-green-600 text-green-800' : 'text-gray-500 hover:text-gray-800'}`}
        >
          Sales Report
        </button>
      </div>

      {tab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border sticky top-24">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Product</h2>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea required value={desc} onChange={e => setDesc(e.target.value)} rows={3} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                  <input required type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                  <input value={image} onChange={e => setImage(e.target.value)} placeholder="https://..." className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500" />
                  <p className="text-xs text-gray-500 mt-1">Provide a direct URL to an image.</p>
                </div>
                <button disabled={loading} type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50 mt-4">
                  {loading ? 'Adding...' : 'Add Product'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Current Products ({products.length})</h2>
            {products.map((p: any) => (
              <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-lg" />
                  ) : (
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400">No Img</div>
                  )}
                  <div>
                    <h3 className="font-bold text-gray-900">{p.name}</h3>
                    <p className="text-gray-500 text-sm">${p.price.toLocaleString()}</p>
                  </div>
                </div>
                <button onClick={() => handleDeleteProduct(p.id)} className="text-red-500 hover:text-red-700 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">All Customer Orders ({orders.length})</h2>
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-4 font-semibold text-gray-600">Date</th>
                  <th className="p-4 font-semibold text-gray-600">Customer</th>
                  <th className="p-4 font-semibold text-gray-600">Items</th>
                  <th className="p-4 font-semibold text-gray-600">Total</th>
                  <th className="p-4 font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map((o: any) => (
                  <tr key={o.id}>
                    <td className="p-4 text-sm text-gray-600">{new Date(o.date).toLocaleString()}</td>
                    <td className="p-4 font-medium">{o.customerName}</td>
                    <td className="p-4 text-sm text-gray-600">
                      {o.items.map((i: any) => `${i.quantity}x ${i.name}`).join(', ')}
                    </td>
                    <td className="p-4 font-bold">${o.total.toLocaleString()}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'report' && (
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Monthly Sales Report</h2>
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <ul className="divide-y">
              {sortedMonths.length === 0 ? (
                <li className="p-6 text-center text-gray-500">No sales data yet.</li>
              ) : (
                sortedMonths.map(month => (
                  <li key={month} className="p-6 flex items-center justify-between">
                    <span className="text-xl font-medium text-gray-800">
                      {new Date(month + '-01').toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                    </span>
                    <span className="text-2xl font-bold text-green-700">
                      ${monthlySales[month].toLocaleString()}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
