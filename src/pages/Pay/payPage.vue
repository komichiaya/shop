<script setup lang="ts">
import { orderStore } from '@/stores/Order'
import { useUserStore } from '@/stores/User'
import { onMounted, ref } from 'vue'
import { CartStore } from '@/stores/Cart'
import List from '@/components/List/ListComponent.vue'
import { ElMessage } from 'element-plus'
const order = orderStore()
const cart = CartStore()
const user = useUserStore()
const value = ref('')
const checkBtn = ref('')
const hasData = ref(false)
const userAddresses = ref([] as Address[])
onMounted(() => {
  init()
  const jsonData = JSON.parse(localStorage.getItem('cartItems') || '[]')
  if (jsonData.length || cart.choseItems.length) {
    if (cart.choseItems.length != 0) {
      localStorage.setItem('cartItems', JSON.stringify(cart.choseItems))
    } else {
      cart.choseItems = jsonData
    }
    hasData.value = true
  } else {
    hasData.value = false
  }
})
const init = async () => {
  // await order.getOrderDetail(orderId.value)
  await user.getUserAddresses()
  userAddresses.value = user.address || []
  const defaultIndex = userAddresses.value.findIndex((item) => item.isDefault)
  if (defaultIndex !== -1) {
    checkBtn.value = userAddresses.value[defaultIndex].id
    // 将默认地址移至首位（先删除后添加，避免遍历中突变）
    const [defaultItem] = userAddresses.value.splice(defaultIndex, 1)
    userAddresses.value.unshift(defaultItem)
  }
}
const handleClick = (i: Address, index: number) => {
  checkBtn.value = i.id
  value.value = i.id
  // firstItem.value = [i]
  // otherItems.value = userAddresses.value.filter((item) => i.id != item.id)
  userAddresses.value.unshift(userAddresses.value.splice(index, 1)[0])
}
const setDefault = async (i: Address) => {
  await user.changeUserDefaultAddress(i.id)
  init()
}
const Edit = (i: Address) => {
  console.log(i)
}
const Delete = async (i: Address) => {
  const code = await user.deleteUserOneAddress(i.id)
  if (code === 200) {
    init()
  }
}
const handleSubmit = async () => {
  const ids = cart.choseItems.map((item) => item.productId)
  const code = await order.checkoutSelective(ids, checkBtn.value)
  if (code === 200) {
    ElMessage.success('下单成功')

  }
}
</script>
<template>
  <div class="m">
    <!-- <descriptions-components :data="order.orderResult" /> -->
    <div class="type">
      <el-steps style="width: 300px" :active="2" finish-status="success">
        <el-step title="Step 1" />
        <el-step title="Step 2" />
        <el-step title="Step 3" />
      </el-steps>
    </div>
    <div class="info">
      <div class="title">配送地址</div>
      <List
        :arr="userAddresses"
        :checkBtn="checkBtn"
        :handleClick="handleClick"
        :setDefault="setDefault"
        :Edit="Edit"
        :Delete="Delete"
      >
      </List>
    </div>
    <div class="info">
      <div class="title">商品信息</div>
      <cartBody :cartInfo="cart.choseItems" type="pay" />
    </div>
    <div class="pay">
      <payAlter :type="'success'" :size="'small'" :link="false" :payData="order.orderResult" :btnclick="handleSubmit">
        <!-- <el-button type="primary" @click="handleSubmit">Submit</el-button> -->
         Submit
      </payAlter>
    </div>
  </div>
</template>
<style>
.el-collapse-item__wrap,
.el-collapse-item__header {
  border-bottom: none;
}
</style>
<style scoped lang="less">
/* @import url(); 引入css类 */

.m {
  padding: 20px 70px;
    height: 100vh;

  .type {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
  .info {
    margin: 20px 0;
    background-color: #fff;
    padding: 20px;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
    .title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 20px;
    }
  }
  .pay {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
}
</style>
