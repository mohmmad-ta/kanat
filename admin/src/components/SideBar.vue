<script setup>

</script>

<template>
  <aside class="relative min-h-full bg-white">
    <div class="fixed sticky top-0">
      <div class="w-full px-6 grid h-screen grid-rows-[auto_1fr_auto]">

        <!-- Header -->
        <div class="bg-gray-400 h-16 border-b border-gray-200 flex items-center px-3">
          <h1 class="text-lg font-bold">My Dashboard</h1>
        </div>

        <!-- Nav (fills middle space) -->
        <nav class="w-full flex flex-col gap-4 py-4">
          <RouterLink
              to="/"
              class="flex items-center w-full gap-3 p-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition"
          >
            <i class="fa-solid fa-right-from-bracket text-lg"></i>
            <span>Logout</span>
          </RouterLink>
        </nav>

        <!-- Footer -->
        <div class="h-16 my-4 w-full border-t flex items-center">
          <RouterLink
              to="/logout"
              class="flex items-center w-full gap-3 p-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition"
          >
            <i class="fa-solid fa-right-from-bracket text-lg"></i>
            <span>Logout</span>
          </RouterLink>
        </div>

      </div>
    </div>
  </aside>
</template>




<style scoped>

</style>