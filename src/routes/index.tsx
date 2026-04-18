import { createFileRoute } from '@tanstack/react-router'
import { fetchProducts } from '../lib/server-functions'
import { useCart } from '../lib/cart-context'
import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'

export const Route = createFileRoute('/')({
  loader: async () => {
    const products = await fetchProducts()
    return { products }
  },
  component: ProductsIndex,
})

function ProductsIndex() {
  const { products } = Route.useLoaderData()
  const { addItem } = useCart()
  const [search, setSearch] = useState('')

  const filtered = products.filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-green-800">Welcome to herbal vedha</h1>
        
        <div className="mb-8 flex justify-center">
          <input 
            type="text" 
            placeholder="Search herbal products..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product: any) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-sm border overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="w-full aspect-[4/3] bg-gray-100">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                  )}
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <h2 className="text-xl font-bold mb-2 text-green-900">{product.name}</h2>
                  <p className="mb-4 text-gray-600 flex-grow text-sm leading-relaxed">
                    {product.shortDescription}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="text-2xl font-bold text-gray-900">
                      ${product.price.toLocaleString()}
                    </div>
                    <button
                      onClick={() => addItem(product)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
