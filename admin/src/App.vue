<script setup>
import { RouterView } from 'vue-router'
import NavBar from "@/components/NavBar.vue";
import SideBar from "@/components/SideBar.vue";
import {useDataStore} from "@/stores/storeData.js"
const store = useDataStore()
</script>

<template>
  <main class="min-h-screen w-full flex bg-gray-200">
    <Transition>
      <SideBar :class="[
        'overflow-hidden duration-500',
        store.slidOpen ? 'w-96' : 'w-0'
      ]"  />
    </Transition>
    <div class="w-full relative">
      <NavBar class="sticky top-0" />
      <RouterView />
    </div>
  </main>
</template>
