<script setup lang="ts">
import { getCarouselList } from '@/api'
import HeaderCarousel from '@/components/HeaderCarousel/headerCarousel.vue'
import HomeBody from '@/components/HomeBody/homeBody.vue'
import { onMounted, ref } from 'vue'
const carouselList = ref([] as Carousel[])
onMounted(async () => {
  const { code, data } = await getCarouselList()
  if (code === 200) {
    carouselList.value = data as Carousel[]
  }
  carouselList.value.map(item => console.log (item.id))
})
</script>
<template>
  <div class="b">
    <div class="category">
      <HeaderCarousel :carouselList="carouselList"/>
    </div>
    <div class="m">
      <HomeBody />
    </div>
  </div>
</template>

<style scoped>
.category {
  margin-top: 40px;
}
.m {
  margin-top: 40px;
}
</style>
