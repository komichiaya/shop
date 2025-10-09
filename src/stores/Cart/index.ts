import { userCart, removeCartItem, userAddCart, updateCartItem } from '@/api'
import type { set } from '@vueuse/core'
import { defineStore } from 'pinia'

export const CartStore = defineStore('cart', {
  state: () => {
    return {
      cartList: [] as Cart[],
      choseItems: [] as Cart[],
      cart: {
        id: '',
        quantity: 0,
        createdAt: '',
        updatedAt: '',
        userId: '',
        productId: '',
        product: {} as Product,
      },
    }
  },
  actions: {
    async getMyCart() {
      const { data } = await userCart()
      this.cartList = data as Cart[]
    },
    setChoseItems(items: Cart[]) {
      this.choseItems = items
    },
    async updateCartItemQuantity(id: string, quantity: string) {
      const { code, data } = await updateCartItem(id, {
        quantity: quantity,
      })
      if (code === 200) {
        const cart = this.cartList.find((item) => item.id === id)
        if (cart) {
          cart.quantity = Number(quantity)
        }
        return true
      } else {
        return false
      }
    },
    async addCart(productId: string, quantity: string) {
      const { code, data } = await userAddCart({
        productId,
        quantity: quantity,
      })
      if (code === 200) {
        const cart = this.cartList.find((item) => item.product.id === productId)
        if (!cart?.id) {
          this.cartList.push(data as Cart)
        }
        return true
      } else {
        return false
      }
    },
    async delCartItems(id: string) {
      const { code } = await removeCartItem(id)
      if (code === 200) {
        this.cartList = this.cartList.filter((item) => item.product.id !== id)
      }
      return code
    },
  },
  getters: {
    cartLength(state) {
      return state.cartList.length
    },
  },
})
