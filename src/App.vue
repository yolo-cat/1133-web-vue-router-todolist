<template>
  <nav>
    <router-link to="/todos">所有待辦事項</router-link> |
    <router-link to="/todos/finished">已完成事項</router-link>
  </nav>
  <router-view />
</template>

<script setup>
// 無需額外 JS
</script>

<style scoped>
nav {
  margin-bottom: 20px;
}
router-link {
  margin-right: 10px;
}
</style>

