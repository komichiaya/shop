<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { pay } from '@/api'
import { useRouter } from 'vue-router'
import { orderStore } from '@/stores/Order'
const order = orderStore()
const router = useRouter()
const props = defineProps({
  payData: {
    type: Object,
    default: () => {},
  },
  showBtn: {
    type: Boolean,
    default: true,
  },
  type: {
    type: String,
    default: 'success',
  },
  size: {
    type: String,
    default: 'small',
  },
  link: {
    type: Boolean,
    default: true,
  },
  btnclick: {
    type: Function,
    default: function () {},
  },
})
const dialogVisible = ref(false)
const handlePay = async () => {
  try {
    await pay(props.payData.id, 'weatch')
    ElMessage.success('支付成功')
    dialogVisible.value = false
    setTimeout(() => {
      router.push({ name: 'orderDetail', params: { orderId: order.orderResult.id } })
    }, 1000)
  } catch {
    ElMessage.error('支付失败')
  }
}
const handleClose = (done: () => void) => {
  done()
}
</script>
<template>
  <el-button
    v-if="showBtn"
    :type="type"
    :size="size"
    :link="link"
    @click="
      () => {
        dialogVisible = true
        btnclick()
      }
    "
  >
    <slot></slot
  ></el-button>
  <el-dialog
    v-model="dialogVisible"
    :title="`订单号：${payData.id}`"
    width="500"
    :before-close="handleClose"
  >
    <el-button type="primary" @click="handlePay">模拟支付</el-button>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false"> Confirm </el-button>
      </div>
    </template>
  </el-dialog>
</template>
