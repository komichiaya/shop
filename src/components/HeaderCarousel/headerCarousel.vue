<script lang="ts" setup>
defineProps<{
  carouselList: Carousel[]
}>()
</script>
<template>
  <el-carousel :interval="4000" type="card" height="360px">
    <el-carousel-item v-for="item in carouselList" :key="item.id">
      <el-empty :image-size="200" v-if="!item.imageUrl" />
      <el-image :src="'/server' + item.imageUrl" style="width: 100%; height: 100%" v-else/>
    </el-carousel-item>
  </el-carousel>
</template>

<style scoped>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
