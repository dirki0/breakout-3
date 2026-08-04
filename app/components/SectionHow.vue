<script setup lang="ts">
defineProps<{
  title: string
  description: string
  steps: Array<unknown>
}>()

const containerRef = ref<HTMLElement | null>(null)
const ScrollTrigger = useScrollTrigger()

const items = [
  'https://picsum.photos/640/640?random=1',
  'https://picsum.photos/640/640?random=2',
  'https://picsum.photos/640/640?random=3',
  'https://picsum.photos/640/640?random=4',
  'https://picsum.photos/640/640?random=5',
  'https://picsum.photos/640/640?random=6'
]
const carousel = useTemplateRef('carousel')
const activeIndex = ref(0)
function onSelect(index: number) {
  activeIndex.value = index
}

function select(x: boolean, index: number) {
  if (x) {
    activeIndex.value = index
    carousel.value?.emblaApi?.scrollTo(index)
  }
}

useGsap(() => {
  // gsap.from('.step', { opacity: 0, x: 50,
  //   scrollTrigger: { scrub: 0, trigger: '.step', onToggle: self => console.log('toggled, isActive:', self.isActive) }
  // })
  ScrollTrigger.create({ pin: '.caro', start: 'top 40%', end: '+=1200' })
  ScrollTrigger.create({ trigger: '.step-0', start: 'top 50%', end: '+=200', onToggle: self => select(self.isActive, 0) })
  ScrollTrigger.create({ trigger: '.step-1', start: 'top 50%', end: '+=200', onToggle: self => select(self.isActive, 1) })
  ScrollTrigger.create({ trigger: '.step-2', start: 'top 50%', end: '+=200', onToggle: self => select(self.isActive, 2) })
  // auto-reverted — ScrollTrigger too
}, { scope: containerRef })
</script>

<template>
  <div
    ref="containerRef"
    class="container"
  >
    <div class="title stagg">
      {{ title }}
    </div>
    <div class="description stagg ">
      {{ description }}
    </div>

    <div :class="`flex`">
      <div
        class="icon-list bg-primary/10"
      >
        <UCarousel
          ref="carousel"
          v-slot="{ item }"
          fade
          :items="items"
          class="w-full max-w-xs mx-auto caro bg-primary"
          @select="onSelect"
        >
          {{ item }}
          <img
            :src="item"
            width="320"
            height="320"
            class="rounded-lg"
            loading="lazy"
          >
        </UCarousel>
      </div>

      <div class="steps-list flex flex-col gap-100 bg-primary/10">
        <div
          v-for="(step, index) in steps"
          :key="step.label"
          :class="`flex-col flex items-center gap-6 step step-${index}`"
        >
          <div class="title">
            {{ step.label }}
          </div>
          <div class="description">
            {{ step.description }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
