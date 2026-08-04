<script setup lang="ts">
const banner = ref<HTMLElement | null>(null)

defineProps<{
  steps: Array<unknown>
}>()
onMounted(() => {
  // gsap.from(banner.value, {
  //   delay: 0.3,
  //   duration: 0.6,
  //   ease: 'power2.out',
  //   opacity: 0,
  //   y: 30,
  //   stagger: 1
  // })

  // gsap.from(banner.value, {
  //   delay: 1,
  //   duration: 1,
  //   ease: 'power2.out',
  //   opacity: 0
  // })

  // gsap.fromTo(banner.value, { opacity: 0 }, { opacity: 1, duration: 1, delay: 1 })

  gsap.to('.stagg', {
    y: 10,
    duration: 0.25,
    stagger: 0.5,
    delay: 1
    // yoyo: true,
    // repeat: 0
  })

  // gsap.to('.stagg', { inertia: { y: 300 } })
})
</script>

<template>
  <div>
    <div
      ref="banner"
      v-gsap.whenVisible.delay-200.from="{
        opacity: 0,
        y: 20,
        start: 'top 60%',
        end: '+=300px'
      }"
      class="description"
    >
      Start Trading with Breakout's Capital Today
    </div>
    <!-- <div
      v-gsap.whenVisible.delay-1200.stagger.from="{ opacity: 0.1, stagger: 1, start: 'top 60%', end: '+=300px' }"
      class="grid lg:grid-cols-3 gap-6"
    > -->
    <div
      v-gsap.whenVisible.delay-200.stagger.from="{
        opacity: 0.1,
        stagger: 1,
        start: 'top 80%',
        end: '+=300px'
      }"
      class="grid lg:grid-cols-3 gap-6"
    >
      <div
        v-for="(step, index) in steps"
        :key="step.label"
        class=" flex flex-col lg:flex-row items-center gap-0 mx-auto w-full"
      >
        <div :class="`trader-step card flex-col flex trader-step-${index}`">
          <UIcon
            :name="step.class"
            class="icon"
          />
          <div class="title">
            {{ step.value }}
          </div>
          <div class="description">
            {{ step.label }}
          </div>
        </div>
        <USeparator
          v-if="index + 1 < steps.length"
          :ui="{ border: 'border-none', icon: '' }"
          class="z-2 w-0 hidden lg:flex"
          orientation="vertical"
          icon="i-lucide-move-right"
        />
        <USeparator
          v-if="index + 1 < steps.length"
          :ui="{ border: 'border-none', icon: '' }"
          class="z-2 h-0 w-full lg:hidden"
          orientation="horizontal"
          icon="i-lucide-move-down"
        />
      </div>
    </div>
  </div>
</template>
