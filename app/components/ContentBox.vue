<script setup lang="ts">
const ScrollTrigger = useScrollTrigger()
const containerRef = ref<HTMLElement | null>(null)

useGsap(() => {
  gsap.from('.card', {
    opacity: 0,
    y: 40,
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.card',
      start: 'top 85%',
      end: 'top 50%',
      scrub: true
    }
  })
  // ScrollTrigger.refresh() available via the composable outside
}, { scope: containerRef })
</script>

<template>
  <div ref="containerRef">
    <div class="card">
      Card 1
    </div>
    <div class="card">
      Card 2
    </div>
  </div>
</template>
