<script setup lang="ts">
import { useUserStore } from '@/stores/User'
import { onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

onMounted(async () => {
  await userStore.getMyOrder()
  await userStore.getUserAddresses()
})

// 使用计算属性处理订单数据
const processedOrders = computed(() => {
  return userStore?.myOrders?.map((item) => {
    const address = userStore.address?.find((i) => i.id === item.addressId)
    const addressText = address
      ? `${address.province} ${address.city} ${address.district} ${address.address}
  ${address.name}
  ${address.phone.slice(0, 4)}****${address.phone.slice(8)}`
      : '无'

    const displayAddress = address ? address.name : '无'

    let statusText = ''
    let showPayBtn = false
    switch (item.status) {
      case 'PENDING':
        showPayBtn = true
        statusText = '待付款'
        break
      case 'PAID':
        showPayBtn = false
        statusText = '待发货'
        break
      case 'SHIPPED':
        statusText = '待收货'
        break
      case 'COMPLETED':
        statusText = '已完成'
        break
      case 'CANCELLED':
        statusText = '已取消'
        break
      default:
        statusText = '未知状态'
    }

    return {
      ...item,
      addressText,
      displayAddress,
      statusText,
      showPayBtn,
    }
  })
})

const handleClick = (item: Order) => {
  router.push({ name: 'orderDetail', params: { orderId: item.id } })
}
</script>
<template>
  <div class="m">
    <div class="list">
      <div class="title">订单列表</div>
      <div class="b">
        <el-card
          v-for="item in processedOrders"
          :key="item.id"
          class="order"
          @click="handleClick(item)"
        >
          <template #header>
            <span>订单号：{{ item.id }}</span>
          </template>
          <div class="card-body">
            <div class="info">
              <div v-for="i in item.items" :key="i.id" class="item">
                <div class="img">
                  <img
                    :src="'/server' + i.product.imageUrls[0]"
                    style="width: 100%; height: 100%"
                  />
                </div>
                <p class="detail">{{ i.product.title }} x{{ i.quantity }}</p>
              </div>
            </div>
            <div class="price">$ {{ item.total }}</div>
            <div class="type">
              {{ item.statusText }}
              <payAlter
                :showBtn="item.showPayBtn"
                :type="'success'"
                :size="'small'"
                :link="true"
                :payData="item"
              >
                去付款
              </payAlter>
            </div>
            <div class="address">
              <el-tooltip
                class="box-item"
                effect="dark"
                :content="item.addressText"
                placement="left"
              >
                <el-text>{{ item.displayAddress }}</el-text>
              </el-tooltip>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.m {
  padding: 20px 70px;
  height: 100vh;
}
.list {
  height:90vh;
  background-color: #fff;
  padding: 20px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  .title {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 20px;
  }
  .b {
    height: 80vh;
    overflow: auto;
    .order {
      margin-bottom: 20px;
      cursor: pointer;
      .card-body {
        display: flex;
        flex-direction: row;
        .info {
          width: 70%;
          border-right: 1px solid #f0f0f0;
          .item {
            display: flex;
            align-items: center;
            margin-bottom: 10px;
            .img {
              width: 100px;
              height: 100px;
              margin-right: 20px;
            }
          }
        }
        .price,
        .type,
        .address {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 10%;
          padding: 0 20px;
          font-size: 16px;
          border-right: 1px solid #f0f0f0;
        }
        .address {
          cursor: pointer;
        }
      }
    }
  }
}
</style>
