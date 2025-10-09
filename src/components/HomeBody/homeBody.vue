<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowRight } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
// import type { TabPaneName } from 'element-plus'
import shopCard from '@/components/ShopCard/shopCard.vue'
import { productsStore } from '@/stores/Product'
import { categoriesStore } from '@/stores/Categories'
const router = useRouter()

const editableTabsValue = ref()
const categories = categoriesStore()
const products = productsStore()
onMounted(async () => {
  await categoriesStore().setCategories()
  editableTabsValue.value = categories.categories[0].id
  await products.setProducts({ page: '1', pageSize: '10', categoryId: editableTabsValue.value })

})
const handleTabsEdit = () => {
  router.push('/filter')
}
const handleTabChange = (val: string) => {
  products.setProducts({ page: '1', pageSize: '10', categoryId: val })
  editableTabsValue.value = val
}
</script>
<template>
  <div class="menu">
    <el-tabs v-model="editableTabsValue" addable @tab-add="handleTabsEdit" class="menu-tabs" @tab-change="handleTabChange">
      <template #add-icon>
        <el-icon :size="20"><ArrowRight /></el-icon>
      </template>
      <el-tab-pane
        v-for="item in categories.categories"
        :key="item.id"
        :label="item.name"
        :name="item.id"
      >
        <p>{{ item.name }}</p>
        <el-row :gutter="8">
          <el-col :span="6" v-for="i in products.products" :key="i.id" class="box-card">
            <shopCard :product="i" />
          </el-col>
        </el-row>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped>
/* @import url(); 引入css类 */
.menu {
  margin: 0 30px;
}
.box-card {
  margin-top: 8px;
}
</style>
<style>
.el-tabs__nav-wrap:after {
  background-color: #fff;
}
.menu-tabs > .el-tabs__header {
  background-color: #fff;
}
.el-tabs__new-tab {
  border: none;
}
.menu-tabs > .el-tabs__content {
  padding: 40px 0;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
</style>
