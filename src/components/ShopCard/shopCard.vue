<script setup lang="ts">
import { CartStore } from '@/stores/Cart'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { defineProps } from 'vue'
// const value = ref(3) rate
import { useRouter } from 'vue-router'
const router = useRouter()
const cart = CartStore()
const props = defineProps({
  product: {
    type: Object,
    default: () => {},
  },
  addBtn: {
    type: Boolean,
    default: true,
  },
})
const handleClick = (event: Event) => {
  event.stopPropagation()
  router.push({
    path: `/goodsInfo/${props.product.id}`,
  })
}
const addCart = (event: Event, product: Product) => {
  event.stopPropagation()
  cart.addCart(product.id, '1')
  ElMessage.success('添加成功')
}
</script>
<template>
  <el-card
    shadow="hover"
    @click="handleClick"
    style="flex: 1"
    class="shop-card"
    footer-class="shop-card-footer"
  >
    <div class="img">
      <img
        style="width: 100%; height: 100%; object-fit: contain"
        :src="'/server' + props.product.imageUrls.slice(-1)"
      />
    </div>
    <template #footer>
      <p class="price">¥{{ props.product.price }}</p>
      <p class="title">{{ props.product.title }}</p>
      <!-- <el-text :max-line="2" class="title">{{ props.product.title }}</el-text> -->
      <div class="bottom">
        <!-- <el-rate v-model="value" disabled /> -->
        <el-button
          :icon="Plus"
          circle
          v-if="props.addBtn"
          @click="(e: Event) => addCart(e, props.product as Product)"
        ></el-button>
      </div>
    </template>
  </el-card>
</template>
<style>
.shop-card-footer {
  height: 150px;
}
</style>
<style scoped>
/* @import url(); 引入css类 */

::v-deep .el-card__body {
  padding: 0;
}
.img {
  height: 240px;
}

.title,
.desc {
  font-size: 18px;
  font-weight: 500;
  text-align: left;
  color: #1a1a1a;
  -webkit-transition: color 0.2s ease;
  transition: color 0.2s ease;
  word-break: break-all;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
}
.desc {
  font-size: 14px;
  color: #666;
}
.bottom {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
