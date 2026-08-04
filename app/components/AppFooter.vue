<script setup lang="ts">
const links = [
  { label: 'FAQ', to: '' },
  { label: 'Contact', to: '' },
  { label: 'Terms', to: '' },
  { label: 'Privacy Policy', to: '' },
  { label: 'Cookie Settings', to: '' }
]
const links2 = [
  { label: ' How To Trade Market Structure Like a Pro', to: '' },
  { label: '10 Years of Crypto Trading Knowledge in 10 Minutes', to: '' },
  { label: 'Smart Money Concepts', to: '' },
  { label: 'Breakers Explained', to: '' }
]
</script>

<template>
  <div class="app-footer py-24">
    <div class="container flex flex-col">
      <NuxtLink to="/">
        <AppLogo class="app-logo h-6 w-auto shrink-0 mb-4" />
      </NuxtLink>

      <div class="flex flex-col lg:flex-row">
        <div class="left lg:w-[50%] ">
          <div class="text-xs sm:text-base">
            <p class="font-semibold">
              Trade crypto without depositing your own money.
            </p><p class="mt-3">
              <a class="hover:underline">support@breakoutprop.com</a>
            </p>

            <p class="text-[10px] my-12">
              © 2026 BREAKOUT TRADING GROUP, LLC.
            </p>
          </div>
        </div>
        <div class="right w-full lg:w-[50%] flex gap-12 lg:border-none border-t border-default/15 pt-6 lg:pt-0">
          <div class="links w-full lg:w-[50%] flex flex-col">
            <h4 class="uppercase text-[10px] mb-3">
              Links
            </h4>
            <ULink
              v-for="link in links"
              :key="link.label"
              :to="link.to"
              class="font-normal text-default hover:text-primary active:text-highlighted text-left text-base/6"
            >
              {{ link.label }}
            </ULink>
          </div>
          <div class="links w-full lg:w-[50%] flex flex-col">
            <h4 class="uppercase text-[10px] mb-3">
              Guides
            </h4>
            <ULink
              v-for="link in links2"
              :key="link.label"
              :to="link.to"
              class="font-normal text-default hover:text-primary active:text-highlighted text-left text-xs/5"
            >
              {{ link.label }}
            </ULink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
