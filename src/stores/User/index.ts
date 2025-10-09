import {
  delUserOneAddress,
  getAuthInfo,
  getUserAddressList,
  getUserAllOrder,
  login,
  register,
  updateUserAddress,
} from '@/api'

import { defineStore } from 'pinia'
export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user: {
      id: 0,
      email: '',
      password: '',
      name: '',
      role: 'USER',
    },
    address: [],
    accessToken: null,
    myOrders: [],
  }),
  actions: {
    setUser({ user, accessToken }: UserState) {
      this.user = user
      this.accessToken = accessToken
    },
    async authLogin(data: { email: string; password: string }) {
      const res = await login<UserState>(data)
      if (res.code === 200) {
        this.setUser({
          user: res.data.user,
          accessToken: res.data.accessToken,
        })
        localStorage.setItem('accessToken', res.data.accessToken as string)
      }
      return res.code
    },
    async authRegister(data: { email: string; password: string; name: string }) {
      const res = await register<UserState>(data)
      if (res.code === 200) {
        this.setUser({
          user: res.data.user,
          accessToken: res.data.accessToken,
        })
      }
      return res.code
    },
    async getAuthInfo() {
      const res = await getAuthInfo<UserState['user']>()
      if (res.code === 200) {
        const { email, name, id, role } = res.data
        this.setUser({
          user: {
            email,
            name,
            id,
            role,
            password: '',
          },
          accessToken: localStorage.getItem('accessToken'),
        })
      }
      return res.code
    },
    async getUserAddresses() {
      const { code, data } = await getUserAddressList<Address[]>()
      if (code === 200) {
        this.address = data
        return data
      }
    },
    async changeUserDefaultAddress(id: string) {
      const { code } = await updateUserAddress<Address>(id)
      if (code === 200) {
        this.address = this.address?.map((item) => {
          if (item.id === id) {
            item.isDefault = true
          } else {
            item.isDefault = false
          }
          return item
        })
      }
    },
    async getMyOrder() {
      const { code, data } = await getUserAllOrder<Order[]>()
      if (code === 200) {
        this.myOrders = data

      }
    },
    async deleteUserOneAddress(id: string) {
      const { code } = await delUserOneAddress<Address>(id)
      return code
    },
  },
})
