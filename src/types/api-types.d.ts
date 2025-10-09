interface productsApi {
  page: string
  pageSize: string
  q?: string
  categoryId?: string
  minPrice?: string
  maxPrice?: string
  sortBy?: 'createdAt' | 'price'
  order?: 'asc' | 'desc'
}

