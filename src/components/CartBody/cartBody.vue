<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { ElMessage, type ElTable } from 'element-plus'
import Decimal from 'decimal.js'
import { CartStore } from '@/stores/Cart'
import { useRouter } from 'vue-router'

const props = defineProps<{
  cartInfo: Cart[]
  type?: string
}>()
const multipleTableRef = ref<InstanceType<typeof ElTable>>()
const total = ref(0)
const items = ref<Cart[]>([])
const showSubmitBtn = ref(false)
const cart = CartStore()
const router = useRouter()
onMounted(() => {
  if (props.type == 'pay') {
    updateItemsAndTotal()
  }
})
const handleQuantityChange = async (index: number, row: Cart) => {
  const quantity = row.quantity
  const code = await cart.updateCartItemQuantity(row.product.id, String(quantity))
  if (code) {
    ElMessage.success('更新成功')
  } else {
    ElMessage.error('更新失败')
  }
  if (items.value.length) {
    items.value[index] = row
    handleSelectionChange(items.value)
  }
}
const handleDelete = async (index: number, row: { product: Product }) => {
  const code = await cart.delCartItems(row.product.id)
  if (code === 200) {
    ElMessage.success('删除成功')
  } else {
    ElMessage.error('删除失败')
  }
}
const handleSubmit = async () => {
  router.push(`/pay`)
  localStorage.setItem('cartItems', JSON.stringify(items.value))
  total.value = items.value.reduce((pre: number, cur: Cart) => {
    pre += cur.quantity * Number(cur.product.price)
    return pre
  }, 0)
}
const handleSelectionChange = (val: Cart[]) => {
  items.value = val
  cart.setChoseItems(items.value)
  showSubmitBtn.value = val.length > 0
  total.value = val.reduce((pre: number, cur: Cart) => {
    pre = Number(Decimal(pre).add(Decimal(cur.quantity).mul(Decimal(cur.product.price))))
    return pre
  }, 0)
}
const updateItemsAndTotal = () => {
  if (!props.cartInfo?.length) {
    items.value = []
    total.value = 0
    return
  }

  items.value = [...props.cartInfo]
  total.value = total.value =  items.value.reduce((pre: number, cur: Cart) => {
    pre = Number(Decimal(pre).add(Decimal(cur.quantity).mul(Decimal(cur.product.price))))
    return pre
  }, 0)
}
watch(
  [() => props.cartInfo, () => props.type],
  () => {
    if (props.type == 'pay') {
      updateItemsAndTotal()
    }
  },
  { deep: true },
)
</script>
<template>
  <el-card>
    <el-table
      :data="cartInfo"
      style="width: 100%"
      ref="multipleTableRef"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" v-if="type != 'pay'" />
      <el-table-column prop="productImage" width="100">
        <template #default="scope">
          <img
            :src="'/server' + scope.row.product.imageUrls.slice(-1)[0]"
            :alt="scope.row.product.title"
          />
        </template>
      </el-table-column>
      <el-table-column prop="productName" width="400">
        <template #default="scope">
          <p>{{ scope.row.product.title }}</p>
        </template>
      </el-table-column>
      <el-table-column prop="quantity" label="unit" width="180" v-if="type != 'pay'">
        <template #default="scope">
          <div class="unit">
            <el-input-number
              v-model="scope.row.quantity"
              :min="1"
              :max="scope.row.product.stock"
              @change="handleQuantityChange(scope.$index, scope.row)"
            />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="quantity" label="unit" width="180" v-else>
        <template #default="scope">
          <p> x{{ scope.row.quantity }}</p>
        </template>
      </el-table-column>
      <el-table-column prop="unitPrice" label="Unit Price">
        <template #default="scope"> $ {{ scope.row.product.price }} </template>
      </el-table-column>
      <el-table-column prop="subtotal" label="Subtotal" width="100">
        <template #default="scope">
          $ {{ Number(Decimal(scope.row.quantity).mul(Decimal(scope.row.product.price))) }}
        </template>
      </el-table-column>
      <el-table-column width="100" v-if="type != 'pay'">
        <template #default="scope">
          <el-button size="small" type="danger" @click="handleDelete(scope.$index, scope.row)"
            >Delete</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <div class="total" >
      <p>$ {{ total }}</p>
    </div>

    <div class="control" v-if="type != 'pay'">
      <el-button type="success" @click="handleSubmit" :disabled="!showSubmitBtn">Submit</el-button>
    </div>
  </el-card>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.total {
  font-size: 20px;
  font-weight: bold;
  color: #f56c6c;
  display: flex;
  justify-content: flex-end;
  margin: 20px 20px 0 0;
}
.control {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
.address {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  .title {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 20px;
  }
}
</style>
