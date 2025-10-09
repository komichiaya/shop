<script setup lang="ts">
import { orderStore } from '@/stores/Order'
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Edit, Van, CreditCard, Box ,Checked} from '@element-plus/icons-vue'
const route = useRoute()
const orderId = route.params.orderId
const order = orderStore()
const status_arr = ["PENDING","PAID","SHIPPED","COMPLETED","CANCELLED"]
const orderStatus = computed(() => {
  switch (order.orderResult.status) {
    case 'PENDING':
      return '待付款'
    case 'PAID':
      return '待发货'
    case 'SHIPPED':
      return '待收货'
    case 'COMPLETED':
      return '已完成'
    case 'CANCELLED':
      return '已取消'
    default:
      return '未知状态'
  }
})
const p_color = computed(() => {
  switch (order.orderResult.status) {
    case 'PENDING':
      return 'orange'
    case 'PAID':
      return 'orange'
    case 'SHIPPED':
      return 'orange'
    case 'COMPLETED':
      return 'green'
    case 'CANCELLED':
      return 'red'
    default:
      return '未知状态'
  }
})
onMounted(async () => {
  console.log(orderId)
  await order.getOrderDetail(String(orderId))
})
</script>
<template>
  <div class="m">
    <div class="order-status">
      <div class="left">
        <p class="orderId">订单号:{{ order.orderResult.id }}</p>
        <p class="status" :style="{ color: p_color }">{{ orderStatus }}</p>
        <payAlter
          :showBtn="order.orderResult.status === 'PENDING'"
          :type="'success'"
          :size="'small'"
          :link="false"
          :payData="order.orderResult"
          v-if="order.orderResult.status === 'PENDING'"
        >
          付款
        </payAlter>
      </div>
      <div class="right">
        <el-steps style="max-width: 600px;flex:1" :active="status_arr.indexOf(order.orderResult.status)+1" align-center>
          <el-step title="提交订单" :icon="Edit" />
          <el-step title="付款成功" :icon="CreditCard" />
          <el-step title="商品出库" :icon="Box" />
          <el-step title="等待收货" :icon="Van" />
          <el-step title="已完成" :icon="Checked" />
        </el-steps>
      </div>
    </div>
    <div class="order-info">
      <el-descriptions direction="vertical" :column="4">
        <div v-for="item in order.orderResult.items" :key="item.id">
          <el-descriptions-item label="商品" align="center">
            <div class="item">
              <el-image
                style="width: 100px; height: 100px"
                :src="'/server' + item.product.imageUrls[0]"
              />
              <p class="info">{{ item.product.title }}</p>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="商品编号" align="center">{{ item.id }}</el-descriptions-item>
          <el-descriptions-item label="价格" align="center">{{
            order.orderResult.total
          }}</el-descriptions-item>
          <el-descriptions-item label="商品数量" align="center">
            x {{ item.quantity }}
          </el-descriptions-item>
        </div>
      </el-descriptions>
    </div>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.m{
    height: 100vh;

}
.order-status {
  padding: 10px;
  border-radius: 5px;
  background-color: #fff;
  margin-bottom: 20px;
  display: flex;
  flex-direction: row;
  .left {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    align-content: center;
    justify-content: center;
    align-items: center;
    padding: 20px;
    border-right: 1px solid #999;

    .orderId {
      margin-top: 30px;
      color: #999;
      font-size: 12px;
    }
    .status {
      margin-top: 20px;
      font: 700 24px / 34px 'Microsoft YaHei';
      color: #71b247;
    }
  }
  .right {
    display: flex;
    flex-wrap: nowrap;
    align-content: center;
    justify-content: center;
    align-items: center;
  flex: 1;
    padding: 20px;
  }
}
.order-info {
  margin-bottom: 20px;
}
.item {
  display: flex;
  align-items: flex-start;
  margin-left: 20px;

  .info {
    margin-left: 10px;
  }
}
</style>
