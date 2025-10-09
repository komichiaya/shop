<script setup lang="ts">
import { Check } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
const props = defineProps<{
  arr: Address[]
  checkBtn: string
  handleClick: (item: Address, index: number) => void
  setDefault: (item: Address) => void
  Edit: (item: Address) => void
  Delete: (item: Address) => void
}>()
const showMoreBtn = ref(props.arr.length > 1)
onMounted(() => {
  if (props.arr.length > 1) {
    showMoreBtn.value = true
  }
})
const more = () => {
  showMoreBtn.value = !showMoreBtn.value
}
</script>
<template>
  <div class="list">
    <div v-for="(item, index) in arr" :key="item.id">
      <el-collapse-transition>
        <div v-show="showMoreBtn ? true : index == 0" class="item">
          <div class="prefix">
            <el-button
              @click="handleClick(item, index)"
              :icon="checkBtn == item.id ? Check : null"
              :type="checkBtn == item.id ? 'primary' : 'default'"
              style="width: 200px"
            >
              {{ item.name }} {{ item.city }}
            </el-button>
          </div>
          <div class="body">
            {{ item.name }} {{ item.phone }} {{ item.province }} {{ item.city }} {{ item.district }}
            {{ item.address }}
          </div>
          <div class="tag" v-if="item.isDefault">
            <el-tag type="primary">默认地址</el-tag>
          </div>
          <div class="suffix">
            <el-button link v-if="!item.isDefault" type="success" @click="setDefault(item)"
              >设为默认地址</el-button
            >
            <el-button link type="primary" @click="Edit(item)">编辑</el-button>
            <el-button type="danger" link @click="Delete(item)">删除</el-button>
          </div>
        </div>
      </el-collapse-transition>
    </div>
    <div class="show" >
      <el-button type="primary" link @click="more">{{ showMoreBtn ? '收起' : '更多地址' }}</el-button>
    </div>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.list {
  .item {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin: 10px;
    color: #303133;
    .tag {
      margin-left: 10px;
    }
    .prefix {
      margin-right: 20px;
    }
    .body {
    }
    .suffix {
      margin-left: auto;
      display: none;
    }
    &:hover {
      .suffix {
        display: block;
      }
    }
  }
  .item:hover {
    background-color: #fafafa;
  }
}
</style>
