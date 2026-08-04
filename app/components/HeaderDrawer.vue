<script setup lang="ts">
const drawer_open = ref(false)
const items_theme = ref(['dark', 'light', 'modern', 'young', 'fun'])
</script>

<template>
  <UModal
    v-model:open="drawer_open"

    :ui="{
      header: 'hidden',
      content: 'max-w-full w-full max-h-120 top-0 translate-y-0 rounded-none ring-0',
      body: 'p-0 sm:p-0'
    }"
    :transition="true"
  >
    <UButton
      class=""
      :ui="{ leadingIcon: 'mx-auto' }"
      variant="ghost"
      color="neutral"
      icon="i-lucide-menu"
      size="md"
    />

    <template #body>
      <div class="w-full max-w-(--ui-container) mx-auto ">
        <div class="w-full  px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 h-(--ui-header-height)">
          <div class="left">
            leff
          </div>
          <UButton
            :ui="{ leadingIcon: 'mx-auto' }"
            variant="ghost"
            color="neutral"
            icon="i-lucide-x"
            size="md"
            class="button-generic"
            @click="drawer_open = false"
          />
        </div>
        <div class="h-50 px-4 sm:px-6 lg:px-8 flex justify-between">
          <div class="left">
            leff
          </div>
          <div class="right">
            <div class="border p-1">
              <div class="text-[10px] uppercase px-2">
                Style Variation:
              </div>

              <URadioGroup
                v-model="$colorMode.preference"
                :items="items_theme"
              />
            </div>
          </div>
        </div>
      </div>
    </template>
  </UModal>
</template>
