import { getOneOrderDetail, submitAllCartProducts, submitCartProduct } from '@/api'
import { defineStore } from 'pinia'

export const orderStore = defineStore('order', {
  state: () => ({
    orderList: [],
    orderResult: {} as Order,
  }),
  actions: {
    async checkoutOrder() {
      const { code, data } = await submitAllCartProducts()
      if (code === 200) {
        this.orderResult = data as Order
      }
      return code
    },
    async checkoutSelective(ids: string[], addressId: string) {
      const { code, data } = await submitCartProduct(ids, addressId)
      if (code === 200) {
        this.orderResult = data as Order
      }
      return code
    },
    async getOrderDetail(id: string) {
      const { code, data } = await getOneOrderDetail(id)
      if (code === 200) {
        this.orderResult = data as Order
      }
      return code
    },
  },
  getters: {
    getOrderList: (state) => state.orderList,
  },
})
