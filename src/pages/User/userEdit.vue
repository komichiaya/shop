<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/User'
import { onMounted, ref } from 'vue'
import { getRegionData } from 'region-data'
const route = useRoute()
const userId = ref(String(route.params.userId))
const userStore = useUserStore()
const regionData = getRegionData()
console.log(regionData)
const value = ref([])

const props = {
  expandTrigger: 'hover' as const,
  value: 'name',
  label: 'name',
}

const handleChange = (value) => {
  console.log(value)
}
const formData = ref({
  user: {
    name: '',
    email: '',
  },
})
onMounted(async () => {
  if (userId.value == String(userStore.user.id)) {
    formData.value.user = userStore.user
  } else {
    await userStore.getAuthInfo()
    formData.value.user = userStore.user
  }
})
</script>
<template>
  <div class="edit">
    <el-form :model="formData" label-width="auto" style="max-width: 600px">
      <el-form-item label="用户名" prop="name">
        <el-input v-model="formData.user.name" />
      </el-form-item>

      <el-form-item label="邮箱" prop="email">
        <el-input v-model="formData.user.email" />
      </el-form-item>
    </el-form>
  </div>
</template>

<style scoped lang="less">
/* @import url(); 引入css类 */
.edit {
  padding: 50px 0;
  height: 70vh;
}
</style>
