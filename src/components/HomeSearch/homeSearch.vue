<script setup lang="ts">
import { UserFilled, ShoppingCart } from '@element-plus/icons-vue'
import logo from '/logo.png'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
// const props = defineProps(['type'])
import { useUserStore } from '@/stores/User'
import { CartStore } from '@/stores/Cart'
const router = useRouter()
const userStore = useUserStore()
const cartStore = CartStore()
const searchText = ref('')

const toCart = () => {
  router.push({
    path: `/productCart/${userStore.user.id}`,
  })
}
const handleSearch = () => {
  router.push({
    path: '/filter',
    query: {
      q: searchText.value,
    },
  })
}
</script>
<template>
  <el-row class="search">
    <el-col :span="6">
      <div class="logo">
        <el-image style="width: 40px; height: 40px" :src="logo" />
      </div>
    </el-col>
    <el-col :span="12">
      <div class="search-box">
        <el-input v-model="searchText" clearable placeholder="请输入搜索内容" style="height: 40px">
          <template #append>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </template>
        </el-input>
      </div>
    </el-col>
    <el-col :span="6">
      <div class="right">
        <div class="user">
          <div class="user_avatar">
            <div>
              <el-avatar :icon="UserFilled" />
            </div>
          </div>
          <div>
            <div v-if="!userStore.user.id">
              <el-link @click="router.push({ path: '/login', query: { type: 'login' } })"
                >登录</el-link
              >/
              <el-link @click="router.push({ path: '/login', query: { type: 'register' } })"
                >注册</el-link
              >
            </div>
            <div v-else>
              <p>{{ userStore.user.name }}</p>
            </div>
          </div>
        </div>
        <div class="shopCar" @click="toCart">
          <el-badge :value="cartStore.cartLength" class="item">
            <el-icon size="24">
              <ShoppingCart />
            </el-icon>
          </el-badge>
        </div>
      </div>
    </el-col>
  </el-row>
</template>

<style scoped>
/* @import url(); 引入css类 */
.search {
  padding: 20px 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
}
.right {
  display: flex;
  align-items: center;
  flex-direction: row;
  flex-wrap: nowrap;
  align-content: center;
  justify-content: center;
}
.shopCar {
  margin-left: 20px;
  cursor: pointer;
}
.user {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
}
.user_avatar {
  margin-right: 10px;
}
</style>
