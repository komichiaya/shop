<script setup lang="ts">
import { ref } from 'vue'
import ShopCard from '@/components/ShopCard/shopCard.vue'
import { useUserStore } from '@/stores/User'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { CartStore } from '@/stores/Cart'
// import { getRegionData } from 'region-data'
const props = defineProps<{
  productInfo: Product
  relatedProducts: Product[]
}>()
// const regionData = getRegionData()
// const value1 = ref(4.5)
// const value = ref([])
// const cascaderProps = {
//   expandTrigger: 'hover' as const,
//   value:"name",
//   label:"name"
// }
const router = useRouter()
const num = ref(1)
const cartStore = CartStore()
const handleChange = (value: number | undefined) => {
  console.log(value)
}
const add = async () => {
  const productId = props.productInfo.id
  const res = await cartStore.addCart(productId, String(num.value))
  if (res) {
    ElMessage.success('add cart success')
  } else {
    ElMessage.error('add cart error')
  }
}
const buy = () => {
  router.push(`/pay/${props.productInfo.id}`)
}

const handleChange1 = (value) => {
  console.log(value)
}
</script>
<template>
  <div class="m">
    <div class="title">
      <p>{{ productInfo.title }}</p>
    </div>
    <div class="stock">
      <p class="now_price">${{ productInfo.price }}</p>
      <!-- <p class="old_price">$1999.00</p> -->
      <div class="stock-info">
        <!-- <div class="start">
          <el-rate
            v-model="value1"
            disabled
            show-score
            text-color="#ff9900"
            score-template="{value}"
          />
          <p class="start-desc">(1,245 reviews)</p>
        </div> -->
        <div class="status">
          <p v-if="productInfo.stock > 0">In Stock</p>
          <p style="color: red" v-else>Not In Stock</p>
        </div>
      </div>
    </div>
    <div class="count">
      <el-input-number v-model="num" :min="1" :max="10" @change="handleChange" />
    </div>
    <!-- <div class="desc">
      <p>Ultra HD Camera</p>
    </div> -->
    <div class="design">
      <div class="color"></div>
    </div>
    <div class="btns">
      <el-button type="success" size="large" @click="add">Add to Cart</el-button>
      <el-button type="primary" size="large" @click="buy">Buy Now</el-button>
    </div>
    <!-- <div class="address">
      <p class="title">Delivery Address</p>
      <el-cascader v-model="value" :options="regionData" :props="cascaderProps" @change="handleChange1" size="large"/>
    </div> -->
    <div class="detail">
      <p class="title">Detailed Description</p>
      <el-text> {{ productInfo.description }} </el-text>
    </div>
    <div class="related">
      <p class="title">Related Products</p>
      <div class="list">
        <ShopCard
          v-for="i in relatedProducts"
          :key="i.id"
          class="items"
          :addBtn="false"
          :product="i"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.m {
  width: 100%;
  height: 100%;
  .title {
    font-size: 24px;
    font-weight: 500;
  }
  .address{
    .title {
      margin-bottom: 20px;
    }
  }
  .stock {
    font-size: 24px;
    font-weight: 500;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    margin-bottom: 10px;
    .now_price {
      color: red;
    }
    .old_price {
      color: #999;
      text-decoration: line-through;
      font-size: 12px;
      margin-left: 10px;
    }
    .stock-info {
      display: flex;
      flex-direction: column;
      margin-left: 20px;
      .start {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        flex-wrap: nowrap;
        .start-desc {
          font-size: 12px;
          margin-left: 10px;
          color: #999;
        }
      }
      .status {
        font-size: 16px;
        color: #2eae68;
      }
    }
  }
  .desc {
    font-size: 16px;
  }
  .desc {
    display: flex;
    margin-bottom: 10px;
  }
  .btns {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 10px;
  }
  .detail {
    margin: 20px 0;
    .title {
      margin-bottom: 20px;
    }
  }
  .related {
    .title {
      margin-bottom: 20px;
    }
    .list {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      .items {
        margin-right: 8px;
      }
    }
  }
}
</style>
