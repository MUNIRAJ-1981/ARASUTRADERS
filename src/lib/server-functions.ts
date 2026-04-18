import { createServerFn } from '@tanstack/react-start'
import { requireAuthMiddleware, requireRoleMiddleware } from '../middleware/identity'
import { getProductsStore, getOrdersStore, type Product, type Order, type OrderItem } from './db'

export const fetchProducts = createServerFn({ method: 'GET' })
  .handler(async () => {
    const store = getProductsStore()
    const { blobs } = await store.list()
    if (blobs.length === 0) {
      // Seed some herbal products
      const defaultProducts: Product[] = [
        { id: '1', name: 'Ashwagandha Extract', shortDescription: 'Stress relief and vitality', description: 'A powerful adaptogen to help your body manage stress and boost energy.', price: 19.99, image: 'https://images.unsplash.com/photo-1611078512140-58079df9cc2b?w=400&q=80' },
        { id: '2', name: 'Turmeric Root Powder', shortDescription: 'Anti-inflammatory support', description: 'High-quality organic turmeric powder known for its anti-inflammatory properties.', price: 14.50, image: 'https://images.unsplash.com/photo-1615486171430-802c61e47988?w=400&q=80' },
        { id: '3', name: 'Triphala Blend', shortDescription: 'Digestive health', description: 'Traditional Ayurvedic blend for gentle digestion support and detox.', price: 22.00, image: 'https://images.unsplash.com/photo-1596632738734-712bc9f7e53f?w=400&q=80' }
      ]
      for (const dp of defaultProducts) {
        await store.setJSON(dp.id, dp)
      }
      return defaultProducts
    }

    const products = await Promise.all(blobs.map(async (b) => {
      const p = await store.get(b.key, { type: 'json' }) as Product
      return p
    }))
    return products
  })

export const fetchProduct = createServerFn({ method: 'GET' })
  .inputValidator((d: { id: string }) => d)
  .handler(async ({ data }) => {
    const store = getProductsStore()
    const p = await store.get(data.id, { type: 'json' }) as Product
    return p
  })

export const createProduct = createServerFn({ method: 'POST' })
  .inputValidator((d: { name: string, description: string, price: number, image: string }) => d)
  .middleware([requireAuthMiddleware, requireRoleMiddleware('admin')])
  .handler(async ({ data }) => {
    const store = getProductsStore()
    const id = Date.now().toString()
    const product: Product = {
      id,
      name: data.name,
      shortDescription: data.description.substring(0, 50),
      description: data.description,
      price: data.price,
      image: data.image
    }
    await store.setJSON(id, product)
    return product
  })

export const deleteProduct = createServerFn({ method: 'POST' })
  .inputValidator((d: { id: string }) => d)
  .middleware([requireAuthMiddleware, requireRoleMiddleware('admin')])
  .handler(async ({ data }) => {
    const store = getProductsStore()
    await store.delete(data.id)
    return { success: true }
  })

export const createOrder = createServerFn({ method: 'POST' })
  .inputValidator((d: { items: OrderItem[], total: number }) => d)
  .middleware([requireAuthMiddleware])
  .handler(async ({ data, context }) => {
    const store = getOrdersStore()
    const id = Date.now().toString()
    const order: Order = {
      id,
      userId: context.user.id,
      customerName: context.user.name || context.user.email || 'Unknown',
      items: data.items,
      total: data.total,
      status: 'pending',
      date: new Date().toISOString()
    }
    await store.setJSON(id, order)
    return order
  })

export const fetchMyOrders = createServerFn({ method: 'GET' })
  .middleware([requireAuthMiddleware])
  .handler(async ({ context }) => {
    const store = getOrdersStore()
    const { blobs } = await store.list()
    const orders = await Promise.all(blobs.map(async (b) => {
      const o = await store.get(b.key, { type: 'json' }) as Order
      return o
    }))
    return orders.filter(o => o.userId === context.user.id).sort((a,b) => b.date.localeCompare(a.date))
  })

export const fetchAllOrders = createServerFn({ method: 'GET' })
  .middleware([requireAuthMiddleware, requireRoleMiddleware('admin')])
  .handler(async () => {
    const store = getOrdersStore()
    const { blobs } = await store.list()
    const orders = await Promise.all(blobs.map(async (b) => {
      const o = await store.get(b.key, { type: 'json' }) as Order
      return o
    }))
    return orders.sort((a,b) => b.date.localeCompare(a.date))
  })
