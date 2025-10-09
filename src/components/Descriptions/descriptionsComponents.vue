<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<template>
  <el-descriptions title="{{ data.id }}" direction="vertical" :column="4" border>
    <el-descriptions-item label="Username">{{ data.userName }}</el-descriptions-item>
    <el-descriptions-item label="Telephone">{{ data.telephone }}</el-descriptions-item>
    <el-descriptions-item label="Place" :span="2">{{ data.address }}</el-descriptions-item>
    <el-descriptions-item label="Remarks">
      <el-tag size="small">School</el-tag>
    </el-descriptions-item>
    <el-descriptions-item label="Address">
      No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
    </el-descriptions-item>
  </el-descriptions>
</template>

<style scoped lang="">
/* @import url(); 引入css类 */
</style>
