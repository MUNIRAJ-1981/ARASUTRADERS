import { getStore } from '@netlify/blobs'

export interface Product {
  id: string
  name: string
  shortDescription: string
  description: string
  price: number
  image: string
}

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  userId: string
  customerName: string
  items: OrderItem[]
  total: number
  status: 'pending' | 'completed' | 'cancelled'
  date: string
}

export const getProductsStore = () => getStore('products')
export const getOrdersStore = () => getStore('orders')
