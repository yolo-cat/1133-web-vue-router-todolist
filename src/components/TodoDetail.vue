<template>
  <div>
    <h2>待辦事項詳細頁</h2>
    <p>這裡將顯示單一事項的詳細內容，id: {{ $route.params.id }}</p>
  </div>
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

