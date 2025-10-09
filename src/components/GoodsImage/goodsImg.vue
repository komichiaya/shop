<script setup lang="ts">
import { ref, defineProps, computed } from 'vue'
const props = defineProps<{
  imgUrls: string[]
}>()
const carousel = ref()

const otherImg = computed(() => {
  return [...props.imgUrls].reverse()
})
const selectedIndex = ref(0)
const changeCarousel = (current: number, ) =>{
  selectedIndex.value = current
}
const handleClick = (num: number) => {
  selectedIndex.value = num
  carousel.value.setActiveItem(num)
}
</script>
<template>
  <div class="big">
    <el-carousel
      ref="carousel"
      indicator-position="none"
      :autoplay="false"
      height="auto"
      @change="changeCarousel"
    >
      <el-carousel-item v-for="item in otherImg" :key="item" style="height: 600px">
        <el-image :src="'/server' + item" style="width: 100%; height: 100%" />
      </el-carousel-item>
    </el-carousel>
  </div>
  <div class="more">
    <p class="title">Customer Reviews</p>
    <div class="imgs">
      <el-scrollbar>
        <div class="img-box">
          <el-image
            v-for="(i, index) in otherImg"
            :key="i"
            :src="'/server' + i"
            class="img"
            :class="{ 'img-is-click': selectedIndex == index }"
            @click="handleClick(index)"
          />
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<style scoped>
/* @import url(); 引入css类 */
.more {
  margin-top: 40px;
}
.more .title {
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 20px;
}
.img-box {
  display: flex;
  padding-bottom: 10px;
}
.img {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  margin-right: 10px;
  border-radius: 4px;
}
.img-is-click {
  border: 2px solid #409eff;
}
@media (hover: hover) {
  .img:hover {
    border: 2px solid #409eff;
  }
}
</style>
