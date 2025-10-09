<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/User'
const router = useRouter()
const userStore = useUserStore()
</script>
<template>
  <el-row class="nav">
    <el-col :span="12">
      <el-link class="left" @click="router.push('/')"> 首页</el-link>
    </el-col>
    <el-col :span="12">
      <div class="right">
        <el-link @click="router.push({ name: 'userEdit', params: { userId: userStore.user.id } })">
          {{ userStore.user.name }}</el-link
        >
        <el-divider direction="vertical" />
        <el-link @click="router.push(`/order/${userStore.user.id}`)">订单</el-link>
      </div>
    </el-col>
  </el-row>
</template>

<style scoped>
/* @import url(); 引入css类 */

.nav {
  height: 40px;
  font-size: 12px;
  align-items: center;
  padding: 0 70px;
}
.left {
  float: left;
}
.right {
  display: flex;
  align-items: center;
  float: right;
}
</style>
