// 书籍相关类型定义
export interface Book {
  id: number
  title: string
  author: string
  price: number
  originalPrice: number
  condition: string // 新旧程度
  category: string
  rating: number
  reviewCount: number
  image: string
  description: string
  details: BookDetails
  seller: SellerInfo
}

export interface BookDetails {
  publisher: string
  publishDate: string
  pages: number
  isbn: string
  language: string
}

export interface SellerInfo {
  name: string
  rating: number
  sales: number
  joined: string
}

// 用户相关类型定义
export interface User {
  id: number
  username: string
  email: string
  phone: string
  avatar?: string
  level: string
  points: number
  joinDate: string
  location: string
  bio?: string
  rating: number
}

// 购物车相关类型定义
export interface CartItem {
  id: number
  bookId: number
  title: string
  author: string
  price: number
  quantity: number
  image: string
  condition: string
  seller: string
  selected: boolean
}

// 订单相关类型定义
export interface Order {
  id: number
  userId: number
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  createdAt: string
  updatedAt: string
  shippingAddress: ShippingAddress
}

export interface OrderItem {
  bookId: number
  title: string
  price: number
  quantity: number
  image: string
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'

export interface ShippingAddress {
  recipient: string
  phone: string
  province: string
  city: string
  district: string
  detail: string
  postalCode: string
}

// 分类相关类型定义
export interface Category {
  id: number
  name: string
  icon: string
  count: number
  description?: string
}

// 搜索相关类型定义
export interface SearchFilters {
  keyword?: string
  category?: string
  priceRange?: [number, number]
  condition?: string
  rating?: number
  sortBy?: 'price' | 'rating' | 'date' | 'sales'
  sortOrder?: 'asc' | 'desc'
}