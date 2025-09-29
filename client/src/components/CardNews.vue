<script setup>
const s = defineProps({
  News: {
    type: Object
  },
})
</script>

<template>
  <div class="w-80 relative shadow-md shadow-secondary-100 overflow-hidden text-right bg-secondary-100 p-2 rounded h-80">
    <img class="rounded h-44 w-full" crossorigin="anonymous" :src="News.image" :alt="News.image">
    <h2 class="text-main-50 font-bold text-lg overflow-hidden max-h-6 my-1">{{News.title.length > 30 ? News.title.slice(0, 30) + "..." : News.title}}</h2>
    <hr>
    <p class="text-primary-950 h-[75px] overflow-hidden">{{News.description}}</p>
    <span class="text-secondary-950 text-sm">{{News.createAt.slice(0,10)}}</span>
  </div>
</template>
