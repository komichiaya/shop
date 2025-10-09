<script setup lang="ts">
import ShopCard from '../ShopCard/shopCard.vue'
import { ref } from 'vue'
const props = defineProps({
  width: {
    type: Number,
    default: 0
  }
})
</script>
<template>
  <div class="recommend" :style="{ width: width + 'px' }">
    <p class="title">推荐商品</p>
    <el-card>
      <el-scrollbar>
        <!-- 滚动条包裹部分 -->
        <div class="scrollbar-content">
          <!-- <ShopCard v-for="item in 12" :key="item" class="scrollbar-demo-item" :add-btn="false"/> -->
        </div>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.recommend {
  margin-top: 20px;
  .title{
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 10px;
  }
  .scrollbar-content {
    display: flex;
    margin-bottom: 10px;
    .scrollbar-demo-item {
      flex-shrink: 0;
      margin: 10px;
      border-radius: 4px;
    }
  }
}
</style>
