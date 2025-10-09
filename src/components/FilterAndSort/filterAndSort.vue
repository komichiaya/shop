<script lang="ts" setup>
import { reactive, ref, type PropType } from 'vue'

import type { FormItemProps } from 'element-plus'
import { Sort, Timer } from '@element-plus/icons-vue'
import { useElementSize } from '@vueuse/core'
 defineProps({
  sortCategory: {
    type: Array as PropType<Category[]>,
    default: () => [],
  },
  changeCategory: {
    type: Function as PropType<(val: string) => void>,
    default: () => {},
  },
  changePrice: {
    type: Function as PropType<(min: string, max: string) => void>,
    default: () => {},
  },
  changeSort: {
    type: Function as PropType<(val: string) => void>,
    default: () => {},
  },
})

const form = ref(null)
const { width: formWidth } = useElementSize(form)
const itemLabelPosition = ref<FormItemProps['labelPosition']>('')
const activeNames = ref(['1'])
const formLabelAlign = reactive({
  name: '',
  lowPrice: null,
  highPrice: null,
  type: '',
  tags: '',
})
</script>
<template>
  <p class="title">Filter & Sort</p>
  <el-card style="margin-bottom: 40px">
    <el-form label-position="top" :model="formLabelAlign" style="max-width: 300px" ref="form">
      <el-form-item label="Name" :label-position="itemLabelPosition">
        <el-collapse v-model="activeNames" :style="{ width: formWidth + 'px' }">
          <el-collapse-item title="Category" name="1">
            <div class="category_box">
              <el-button
                link
                @click="changeCategory(item.id)"
                v-for="item in sortCategory"
                :key="item.id"
                >{{ item.name }}</el-button
              >
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-form-item>
      <el-form-item label="Price Range" :label-position="itemLabelPosition">
        <el-row :gutter="20">
          <el-col :span="11">
            <el-input-number
              v-model="formLabelAlign.lowPrice"
              :controls="false"
              style="width: auto"
            >
              <template #prefix>
                <span>￥</span>
              </template>
            </el-input-number>
          </el-col>
          <el-col :span="2"> - </el-col>
          <el-col :span="11">
            <el-input-number
              v-model="formLabelAlign.highPrice"
              :controls="false"
              style="width: auto"
            >
              <template #prefix>
                <span>￥</span>
              </template>
            </el-input-number>
          </el-col>
        </el-row>
        <el-button
          v-if="formLabelAlign.lowPrice || formLabelAlign.highPrice"
          @click="changePrice(String(formLabelAlign.lowPrice), String(formLabelAlign.highPrice))"
          style="flex: 1; margin-top: 8px"
          >搜索</el-button
        >
      </el-form-item>
      <el-form-item label="Sort By" :label-position="itemLabelPosition">
        <div class="sort">
          <div class="price_box">
            <p>Price</p>
            <el-button @click="changeSort('price')">
              <el-icon><Sort /></el-icon>
            </el-button>
          </div>
        </div>
        <div class="sort">
          <div class="price_box">
            <p>Create Time</p>
            <el-button @click="changeSort('createdAt')">
              <el-icon><Timer /></el-icon>
            </el-button>
          </div>
        </div>
      </el-form-item>
      <!-- <el-form-item label="Popular Tags" :label-position="itemLabelPosition">
        <el-radio-group v-model="formLabelAlign.tags" class="popular_tags">
          <el-radio label="1" size="large">Option 1</el-radio>
          <el-radio label="2" size="large">Option 2</el-radio>
        </el-radio-group>
      </el-form-item> -->
    </el-form>
  </el-card>
</template>
<style scoped>
.title {
  font-size: 24px;
  font-weight: bold;
  padding: 20px;
}
.el-radio {
  margin: 0;
}
.category_box {
  display: grid;
  justify-items: start;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 8px;
  grid-template-rows: 20px;
}
.category_box button {
  margin: 0;
  padding: 0;
}
.sort {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-bottom: 8px;
}
.sort .price_box {
  display: flex;
  flex-direction: row;
  margin-left: 20px;
  justify-content: space-between;
}
.popular_tags {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
