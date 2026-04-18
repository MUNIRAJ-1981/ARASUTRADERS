import { createFileRoute, Link } from '@tanstack/react-router'
import { fetchProduct } from '../../lib/server-functions'
import { useCart } from '../../lib/cart-context'
import { ShoppingCart } from 'lucide-react'

export const Route = createFileRoute('/products/$productId')({
  loader: async ({ params }) => {
    const product = await fetchProduct({ data: { id: params.productId } })
    return { product }
  },
  component: ProductPage,
})

function ProductPage() {
  const { product } = Route.useLoaderData()
  const { addItem } = useCart()

  if (!product) {
    return (
      <div className="p-12 text-center text-gray-500">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/" className="text-green-600 hover:underline">Return to Home</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <Link to="/" className="text-green-600 hover:underline mb-8 inline-block">&larr; Back to Products</Link>
      
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-gray-100">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full aspect-square flex items-center justify-center text-gray-400">No Image</div>
          )}
        </div>
        
        <div className="p-8 md:p-12 w-full md:w-1/2 flex flex-col">
          <h1 className="text-4xl font-bold text-green-900 mb-4">{product.name}</h1>
          <div className="text-3xl font-bold text-gray-900 mb-6">${product.price.toLocaleString()}</div>
          
          <div className="prose text-gray-600 mb-8 flex-grow">
            <p>{product.description}</p>
          </div>
          
          <button
            onClick={() => addItem(product)}
            className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 text-lg mt-auto"
          >
            <ShoppingCart size={24} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
