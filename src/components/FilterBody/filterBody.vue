<script setup lang="ts">
import type { PropType } from 'vue'
import ShopCard from '../ShopCard/shopCard.vue'
import { Menu } from '@element-plus/icons-vue'
const props = defineProps({
  products: {
    type: Object as PropType<Products>,
    default: () => ({
      list: [],
      total: 0,
    }),
  },
  changePage: {
    type: Function as PropType<(page: number) => void>,
    default: () => {},
  },
})
const handleChangePage = (page: number) => {
  console.log(page)
  props.changePage(page)
}
console.log(props.products)
</script>
<template>
  <div class="header">
    <p class="title">Result (1-{{ products.list.length }} of {{ products.total }} products)</p>
    <div class="button">
      <el-button>
        <el-icon><Menu /></el-icon>
      </el-button>
      <el-button>
        <el-icon>
          <svg
            t="1756882182035"
            class="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="1601"
            width="200"
            height="200"
          >
            <path
              d="M85.333333 810.837333h85.504V725.333333H85.333333v85.504zM298.666667 810.666667h640v-85.333334H298.666667v85.333334z m-213.333334-255.829334h85.504V469.333333H85.333333v85.504zM298.666667 554.666667h640v-85.333334H298.666667v85.333334zM85.333333 298.837333h85.504V213.333333H85.333333v85.504zM298.666667 298.666667h640V213.333333H298.666667v85.333334z"
              fill="#000000"
              p-id="1602"
            ></path>
          </svg>
        </el-icon>
      </el-button>
    </div>
  </div>
  <div class="filter_body">
    <el-row :gutter="20">
      <el-col :span="6" v-for="i in products.list" :key="i.id">
        <ShopCard :product="i" />
      </el-col>
    </el-row>
  </div>

    <el-pagination
      class="footer"
      :page-size="10"
      :pager-count="11"
      layout="prev, pager, next"
      :total="products.total"
      @change="handleChangePage"
      :hide-on-single-page="true"
    />

</template>

<style scoped>
/* @import url(); 引入css类 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
}
.title {
  font-weight: bold;
  line-height: 24px;
}
.el-col {
  margin-bottom: 20px;
}
.footer {
  display: flex;
  justify-content: center;
  background-color: #fff;
  padding: 20px;
}
</style>
