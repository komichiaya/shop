<script setup lang="ts">
import { useRoute } from 'vue-router'
import GoodsInfo from '@/components/GoodsInfo/goodsInfo.vue'
import GoodsImage from '@/components/GoodsImage/goodsImg.vue'
import { productsStore } from '@/stores/Product'
import { onMounted, watch } from 'vue'
const route = useRoute()
const products = productsStore()
onMounted(() => {
  init()
})
const init = async () => {
  await products.setProduct(String(route.params.id))
  await products.getRelatedProduct(String(products.product.categoryId))
}
watch(
  () => route.params.id,
  async (to, from) => {
    if (to != from) {
      init()
    }
  },
)
</script>
<template>
  <el-card style="margin: 20px 0">
    <el-row style="padding: 40px 20px" :gutter="20" v-if="products.product.id">
      <el-col :span="12">
        <GoodsImage :imgUrls="products.product.imageUrls" />
      </el-col>
      <el-col :span="12">
        <GoodsInfo
          :productInfo="products.product"
          :relatedProducts="products.relatedProduct || []"
        />
      </el-col>
    </el-row>
  </el-card>
</template>

<style scoped lang="">
/* @import url(); 引入css类 */
</style>
