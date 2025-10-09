<script setup lang="ts"></script>
<template>
  <el-col :span="4">
    <div class="footerItem">
      <div class="footerItemTitle">购物指南</div>
      <div class="footerItemContent">
        <ul>
          <li class="footerItemContentItem">购物流程</li>
          <li class="footerItemContentItem">会员介绍</li>
          <li class="footerItemContentItem">生活旅行</li>
          <li class="footerItemContentItem">常见问题</li>
          <li class="footerItemContentItem">大家电</li>
          <li class="footerItemContentItem">联系客服</li>
        </ul>
      </div>
    </div>
  </el-col>
</template>

<style scoped >
/* @import url(); 引入css类 */
  .footerItem{
    padding: 10px;

  }
  .footerItemTitle {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
  .footerItemContentItem{
    font-size: 14px;
    color: #666;
  }
</style>
