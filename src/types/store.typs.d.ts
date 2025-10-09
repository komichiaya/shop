interface UserState {
  user: {
    id: number
    email: string
    password: string
    name: string
    role: 'USER' | 'ADMIN'
  }
  accessToken: string | null
  address?: Address[]
  myOrders?: Order[]
}
interface Products {
  list: Product[]
  total: string
  page: string
  pageSize: string
}

interface Product {
  id: string
  title: string
  description: string
  price: string
  stock: number
  imageUrls: string[]
  createdAt: string
  updatedAt: string
  categoryId: string
  category: Category
}
interface Category {
  id: string
  name: string
  createdAt: string
  updatedAt: string
  products?: Product[]
}
interface Cart {
  id: string
  quantity: number
  createdAt: string
  updatedAt: string
  userId: string
  productId: string
  product: Product
}
interface Carousel {
  id: string
  title: string
  description: string
  imageUrl: string
  link: string
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}
interface Order {
  id: string
  addressId: string
  status: OrderStatus
  total: string
  createdAt: string
  updatedAt: string
  userId: string
  user?: UserState
  items?: OrderItems[]
}
interface OrderItems {
  id: string
  quantity: string
  price: string
  orderId: string
  productId: string
  product: Product
}
interface Address {
  id: string
  userId: string
  user: UserState
  name: string
  phone: string
  province: string
  city: string
  district: string
  address: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}
enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  SHIPPED = 'SHIPPED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}
