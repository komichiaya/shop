<script setup lang="ts">
import LoginAndRegister from '@/components/LoginAndRegister/IndexComponent.vue'
import type { TabsPaneContext } from 'element-plus'
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const activeName = ref('login')
const route = useRoute()
const router = useRouter()
onMounted(() => {
  activeName.value = route.query.type as string
})
watch(route, (newVal) => {
  activeName.value = newVal.query.type as string
})
const handleClick = (tab: TabsPaneContext, ) => {
  router.push({
    path: '/login',
    query: {
      type: tab.paneName,
    },
  })
}
</script>
<template>
  <div class="m">
    <div class="left"></div>
    <div class="right">
      <el-card>
        <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
          <el-tab-pane label="login" name="login">
            <LoginAndRegister />
          </el-tab-pane>
          <el-tab-pane label="register" name="register">
            <LoginAndRegister :type="'register'" />
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </div>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.m {
  width: 100%;
  height: 100%;
  display: flex;
  margin-bottom: 20px;
}
.left {
  width: 50%;
  height: 100%;
  background-color: #f5f5f5;
}
.right {
  width: 50%;
  height: 100%;
}
</style>
