<script setup lang="ts">
defineProps<{
  title: string
  description: string
  image: string
}>()
</script>

<template>
  <div class="container">
    <div class="flex items-center">
      <div class="left">
        <div class="title">
          {{ title }}
        </div>
        <div class="description">
          {{ description }}
        </div>

        <div class="flex flex-wrap justify-center gap-3">
          <a
            class="apple-store-link"
            href="https://apps.apple.com/us/app/breakout-prop-firm-trading/id6757760188"
            target="_blank"
          >
            <img src="/images/applestore.svg">
          </a>
          <a
            class="google-store-link"
            to="https://play.google.com/store/apps/details?id=com.breakoutprop.app"
            target="_blank"
          >
            <img src="/images/googleplay.svg">
          </a>
        </div>
      </div>
      <div class="bg-radial from-current/40 from-0% to-75% to-transparent bg-contain w-1/2">
        <NuxtImg
          class="h-210 mx-auto py-12"
          src="/images/mockups/home_funded_1.png"
        />
      </div>
    </div>
  </div>
</template>
