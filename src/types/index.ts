export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: ProductCategory
  isVegetarian: boolean
  ingredients?: string[]
  weight?: string
  inStock: boolean
  rating: number
  reviewCount: number
  tags: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  addresses: Address[]
}

export interface Address {
  id: string
  name: string
  street: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: OrderStatus
  shippingAddress: Address
  orderDate: Date
  deliveryDate?: Date
}

export type ProductCategory = 'sweets' | 'savories' | 'pickles' | 'snacks' | 'special'
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled'