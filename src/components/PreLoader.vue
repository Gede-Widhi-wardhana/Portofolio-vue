
<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(true)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>

<template>
  <div
    v-if="loading"
    class="w-screen h-screen fixed inset-0 flex items-center justify-center bg-black z-50"
  >
    <div class="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
  </div>
</template>
