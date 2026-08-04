<script setup lang="ts">
const items = computed(() => [
  {
    label: 'Pricing',
    to: '#'
  },
  {
    label: 'Learn',
    to: '#'
  }, {
    label: 'Faq',
    to: '#'
  },
  {
    label: 'More',
    to: '#'
  },
  {
    label: 'Contact',
    to: '#'
  }
])

const trig0 = {
  trigger: '#traderSteps',
  // endTrigger: '#faq',
  start: 'clamp(top 25%)', // when the top of the trigger hits the top of the viewport
  end: 'clamp(bottom, top)', // end after scrolling 500px beyond the start
  scrub: 1
}
const trig1 = {
  trigger: '#bestDashboard',
  start: 'clamp(top 25%)', // when the top of the trigger hits the top of the viewport
  end: '+=100', // end after scrolling 500px beyond the start
  scrub: 1
}

onMounted(() => {
  const mm = gsap.matchMedia()

  // add a media query. When it matches, the associated function will run
  mm.add('(min-width: 800px)', () => {
  // this setup code only runs when viewport is at least 800px wide
    gsap.to('#appLogo', { scrollTrigger: trig0, color: 'var(--ui-primary)', duration: 0.5, delay: 0 })
    gsap.to('#appLogo', { scrollTrigger: trig1, color: 'var(--ui-text)', duration: 0.5, delay: 0 })
  })
})
</script>

<template>
  <div class="app-header">
    <div class="container">
      <div class="header-left">
        <NuxtLink to="/">
          <AppLogo
            id="appLogo"
            class="app-logo w-auto shrink-0"
          />
        </NuxtLink>
      </div>
      <div class="header-right flex items-center">
        <UNavigationMenu
          class="hidden lg:block"
          :ui="{ link: 'uppercase text-xs' }"
          :items="items"
          variant="link"
        />
        <HeaderDrawer />
      </div>
    </div>
  </div>
</template>
