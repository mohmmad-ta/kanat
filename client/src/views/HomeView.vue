<script setup>
import 'vue3-carousel/dist/carousel.css';
import { Carousel, Slide, Navigation } from 'vue3-carousel';
import CardNews from "@/components/CardNews.vue";
import { useDataStore } from '@/stores/StoreData.js'
const store = useDataStore()

const config = {
  autoplay: 4000,
  wrapAround: true,
  pauseAutoplayOnHover: true,
};
const breakpoints = {
  1: {
    itemsToShow: 2.4,
  },
  700: {
    itemsToShow: 3,
  },
  1000: {
    itemsToShow: 3.5,
  },
  1500: {
    itemsToShow: 5.3,
  },
}
</script>

<template>
  <main class="my-16">
    <Carousel class="overflow-hidden mt-28 md:mt-20" :transition="700" v-bind="config">
      <Slide v-for="News in store.sliderNews" :key="News.id">
        <div class="relative ci">
          <RouterLink :to="{ name: 'showNews', params: { id: News.id } }">
            <img class="absolute top-0 left-0 z-0 ci" crossorigin="anonymous" :src="News.image" alt="">
            <div class="w-full h-full container flex items-center justify-end absolute py-12 md:py-16 bottom-0 left-0 z-10">
              <div class="w-[60%] md:w-[40%] h-full rounded-md overflow-hidden relative text-right">
                <div class="absolute h-full z-10 top-0 left-0 inset-0 bg-black/30 backdrop-blur-sm"></div>
                <div class="z-20 inset-0 absolute p-4 md:p-10">
                  <h2 class="w-full text-white font-bold text-lg md:text-2xl mb-2">{{News.title}}</h2>
                  <p class="w-full text-zinc-300 text-md max-h-20 overflow-hidden md:text-lg">{{News.description}}</p>
                </div>
              </div>
            </div>
          </RouterLink>
        </div>
      </Slide>
      <template #addons>
        <Navigation />
      </template>
    </Carousel>

    <div class="container justify-center flex flex-wrap lg:flex-nowrap gap-2 py-14">
      <div class="flex gap-4 justify-center flex-wrap w-full">
        <div v-for="News in store.allNews" :key="News.id">
          <RouterLink :to="{ name: 'showNews', params: { id: News.id } }">
            <CardNews :News="News" />
          </RouterLink>
        </div>
      </div>
    </div>

  </main>
</template>

<style scoped>
.ci{
  width: 100% !important;
  height: 600px !important;
}
@media (max-width: 768px) {
  .ci{
    height: 300px !important;
  }
}

.carousel__viewport {
  perspective: 2000px;
}

.carousel__track {
  transform-style: preserve-3d;
}

.carousel__slide--sliding {
  transition: 1s;
}
</style>