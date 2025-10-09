<script setup lang="ts">
import HomeSearch from '@/components/HomeSearch/homeSearch.vue'
import FilterAndSort from '@/components/FilterAndSort/filterAndSort.vue'
import FilterBody from '@/components/FilterBody/filterBody.vue'
import { useElementSize } from '@vueuse/core'
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProducts } from '@/api'
import { categoriesStore } from '@/stores/Categories'
const search = useTemplateRef('header')
const { height } = useElementSize(search)
const route = useRoute()
const keyword = computed(() => route.query.q)
const page = ref(1)
const pageSize = ref(10)
const products = ref({} as Products)
const categoryId = ref('')
const minPrice = ref('')
const maxPrice = ref('')
const sortBy = ref()
const sortCategory = ref([] as Category[])
const categories = categoriesStore()
const firstIn = ref(false)
onMounted(() => {
  firstIn.value = true
  init()
})
const init = async () => {
  if (keyword.value) {
    const { code, data }: { code: number; data: Products } = await getProducts({
      q: keyword.value as string,
      page: String(page.value),
      pageSize: String(pageSize.value),
      categoryId: categoryId.value ? categoryId.value : undefined,
      minPrice: minPrice.value ? minPrice.value : undefined,
      maxPrice: maxPrice.value ? maxPrice.value : undefined,
      sortBy: sortBy.value,
    })
    if (code == 200) {
      products.value = data
      if (firstIn.value) {
        const categoryList = data.list.map((item) => item.category)
        const map = new Map()
        categoryList.forEach((item) => {
          if (!map.has(item.id)) {
            map.set(item.id, item)
          }
        })
        sortCategory.value = Array.from(map.values())
      }
    }
  } else {
    if (categories.categories.length) {
      const { code, data }: { code: number; data: Products } = await getProducts({
        q: keyword.value ? (keyword.value as string) : undefined,
        page: String(page.value),
        pageSize: String(pageSize.value),
        categoryId: firstIn.value ? categories.categories[0].id : categoryId.value,
        minPrice: minPrice.value ? minPrice.value : undefined,
        maxPrice: maxPrice.value ? maxPrice.value : undefined,
        sortBy: sortBy.value,
      })
      if (code === 200) {
        products.value = data
        sortCategory.value = categories.categories
      }
    }
  }
  firstIn.value = false
}
const changePage = (val: number) => {
  page.value = val
  init()
}
const changeCategory = (val: string) => {
  categoryId.value = val
  init()
}
const changePrice = (min: string, max: string) => {
  minPrice.value = min
  maxPrice.value = max
  init()
}
const changeSort = (val: string) => {
  sortBy.value = val
  init()
}
watch(
  () => route.query.q,
  () => {
    init()
  },
)
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header ref="header" style="height: auto; padding: 0px">
        <HomeSearch />
      </el-header>
      <el-container :style="{ marginTop: height + 'px' }">
        <el-aside style="width: 300px">
          <FilterAndSort
            :sortCategory="sortCategory"
            :changeCategory="changeCategory"
            :changePrice="changePrice"
            :changeSort="changeSort"
          />
        </el-aside>
        <el-main>
          <FilterBody
            :products="products"
            v-if="JSON.stringify(products) != '{}'"
            :changePage="changePage"
          />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped>
/* @import url(); 引入css类 */
.m {
  border: 1px solid;
  border-radius: 20px;
}
</style>
