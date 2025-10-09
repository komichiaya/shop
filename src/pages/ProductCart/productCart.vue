<script setup lang="ts">
import CartBody from '@/components/CartBody/cartBody.vue'
import RecommendedProducts from '@/components/RecommendedProducts/recommendedProducts.vue'
import { CartStore } from '@/stores/Cart'
import { useUserStore } from '@/stores/User'
import { useElementSize } from '@vueuse/core'
import { onMounted, ref } from 'vue'
const body = ref<HTMLDivElement>()
const { width } = useElementSize(body)
const cart = CartStore()
const userStore = useUserStore()
onMounted(() => {
  cart.getMyCart()
  userStore.getUserAddresses()
})
</script>
<template>
  <div class="m">
    <CartBody ref="body" :cartInfo="cart.cartList" />
    <RecommendedProducts :width="width" />
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.m {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}
</style>
