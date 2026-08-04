<script setup lang="ts">

defineProps<{
  title: string
  description: string
  steps: Array<unknown>
}>()
onMounted(() => {
  // gsap.from(banner.value, {
  //   delay: 1,
  //   duration: 1,
  //   ease: 'power2.out',
  //   opacity: 0
  // })

  // gsap.fromTo(banner.value, { opacity: 0 }, { opacity: 1, duration: 1, delay: 1 })

  // const tl = gsap.timeline({
  //   scrollTrigger: '.stagg', // start the animation when ".box" enters the viewport (once)
  //   y: -50
  // })

  const tl2 = gsap.timeline({
  // yes, we can add it to an entire timeline!
    scrollTrigger: {
      trigger: '#traderSteps',
      // pin: true,
      start: 'top 50%', // when the top of the trigger hits the top of the viewport
      end: '+=500', // end after scrolling 500px beyond the start
      scrub: 0

    }
  })

  tl2.addLabel('star')
    .from('.stagg-0 .icon', { y: -20, duration: 0.5 })
    .from('.stagg-1 .icon', { y: -20, duration: 0.5 })
    .from('.stagg-2 .icon', { y: -20, rotation: 45, duration: 0.5 })
    .addLabel('colo')
    // .to('.stagg-0', { borderColor: 'var(--ui-highlighted)', color: 'var(--ui-highlighted)', yoyo: true, repeat: 1, duration: 4 })
    // .to('.stagg-1', { color: 'var(--ui-highlighted)', yoyo: true, repeat: 1, duration: 4 })
    .to('.stagg-2', { color: 'var(--ui-primary)' })
    // .to('.title.stagg', { color: 'var(--ui-highlighted)' })
    // .to('.description.stagg', { color: 'var(--ui-highlighted)' })
})
</script>

<template>
  <div class="container">
    <div class="title stagg">
      {{ title }}
    </div>
    <div class="description stagg">
      {{ description }}
    </div>
    <!-- <div
      v-gsap.whenVisible.delay-200.stagger.from="{
        opacity: 0.1,
        stagger: 1,
        each: 100,
        start: 'top 80%',
        end: '+=600px'
      }"
      class="grid lg:grid-cols-3 gap-6 bg-[#FFF]/6 overflow-hidden"
    > -->
    <div class="grid lg:grid-cols-3 gap-6">
      <div
        v-for="(step, index) in steps"
        :key="step.label"
        :class="`flex flex-col lg:flex-row items-center gap-0 mx-auto w-full stagg stagg-${index}`"
        class=" "
      >
        <div :class="`trader-step card flex-col flex trader-step-${index}`">
          <UIcon
            :name="step.class"
            :class="`icon stagg`"
          />
          <div class="title">
            {{ step.label }}
          </div>
          <div class="description">
            {{ step.description }}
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
