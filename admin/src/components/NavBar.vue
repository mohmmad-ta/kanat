<script setup>
import {useDataStore} from "@/stores/storeData.js"
const store = useDataStore()
</script>

<template>
  <header class="bg-white w-full h-16 flex items-center justify-between">
    <div class="container">
      <div class="flex items-center justify-between h-16">
        <nav class="flex items-center gap-3 text-primary-950">
          <button @click="store.slidOpen = !store.slidOpen" class="hover:text-primary-500 duration-150">
            <i class="fa-solid fa-magnifying-glass text-lg"></i>
          </button>
        </nav>
        <RouterLink to="/" class="hover:text-primary-500 duration-150">
          <img class="w-32" src="../assets/logo.png" alt="">
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>

</style>