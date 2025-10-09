import { getCategoriesById, getProductDetail, getProducts } from '@/api'
import { defineStore } from 'pinia'

export const productsStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    relatedProduct: [] as Product[] | undefined,
    product: {} as Product,
    total: 0,
    page: 0,
    pageSize: 0,
  }),
  actions: {
    async setProducts(query: productsApi) {
      const res = await getProducts<Products>(query)
      this.products = res.data.list
      this.total = Number(res.data.total)
      this.page = Number(res.data.page)
      this.pageSize = Number(res.data.pageSize)
    },
    async setProduct(id: string) {
      const { data } = await getProductDetail(id)
      this.product = data as Product
    },
    async getRelatedProduct(id: string) {
      const { data } = await getCategoriesById(id)
      this.relatedProduct = (data as Category).products
    },
  },
})
