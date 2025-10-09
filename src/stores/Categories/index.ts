import { getCategories } from "@/api"
import { defineStore } from "pinia"

export const categoriesStore = defineStore('categories', {
  state: () => ({
    categories: [] as Category[],
  }),
  actions: {
    async setCategories() {
      const res = await getCategories<Category[]>()
      this.categories = res.data
    },
  },
})
