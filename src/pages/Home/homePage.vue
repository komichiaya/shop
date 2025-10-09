<script setup lang="ts">
import headerCom from '@/components/Header/headerCom.vue'
import homeSearch from '@/components/HomeSearch/homeSearch.vue'
import footerItems from '@/components/FooterItems/footerItems.vue'
import { useElementSize, useWindowSize } from '@vueuse/core'
import {  useTemplateRef, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/User'
import { CartStore } from '@/stores/Cart'
const route = useRoute()
const elH = useTemplateRef('header')
const { height } = useWindowSize()
const { height: headerHeight } = useElementSize(elH)
const user = useUserStore()
const cart = CartStore()
onMounted(async () => {
  if(localStorage.getItem('accessToken')){
    await user.getAuthInfo()
    await cart.getMyCart()
  }
})

</script>
<template>
  <div class="common-layout">
    <el-container>
      <el-header style="padding: 0px; height: auto" ref="header">
        <headerCom></headerCom>
        <homeSearch v-if="route.name === 'index'" />
      </el-header>
      <el-main style="padding: 0px; margin: 0px">
        <div>
          <el-scrollbar :height="height - headerHeight + 'px'">
            <div class="viewport">
              <router-view></router-view>
            </div>
            <el-footer  style="height: auto; background-color: #fff">
              <el-row class="row-bg" justify="space-evenly">
                <footerItems v-for="i in 5" :key="i"></footerItems>
              </el-row>
            </el-footer>
          </el-scrollbar>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<style scoped>
/* @import url(); 引入css类 */

.viewport {
  padding: 0 70px;
}
</style>
