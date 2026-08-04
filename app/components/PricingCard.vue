<script setup lang="ts">
interface ConditionalProps {
  title?: string
  description?: string
  price?: string
}

// const props = defineProps<ConditionalProps>()
defineProps<ConditionalProps>()
</script>

<template>
  <div
    class="card group"
  >
    <div class="title-description">
      <div class="text-xl text-center tracking-tight font-bold">
        {{ title }}
      </div>
      <div class="text-xs lg:text-xs font-normal text-center line-clamp-1">
        {{ description }}
      </div>
    </div>
    <div class="price flex items-center w-fit mx-auto mt-3">
      <div class="text-6xl tracking-tight">
        {{ price }}
      </div>
      <UBadge variant="outline"
        :ui="{ base: 'badge tracking-wide uppercase font-[600] rounded-full ring-default' }"
        color="neutral"
        size="xs"
      >
        One-time
      </UBadge>
    </div>
    <div class="text-xs lg:text-sm min-w-40 lg:px-8 pt-2 mx-auto w-fit text-center font-sans border-t border-current/15">
      or <span class="font-sans font-bold">$54</span> for 90% split
    </div>
    <div class="text-xs lg:text-xs w-full my-3 mx-auto text-dimmed">
      <div class="pricing-info-table-row">
        <div class="">
          Profit target
        </div>
        <div class="">
          10%
        </div>
      </div>
      <div class="pricing-info-table-row">
        <div class="">
          Daily Loss Limit
        </div>
        <div class="">
          3%
        </div>
      </div>
      <div class="pricing-info-table-row">
        <div class="">
          Max Drawdown
        </div>
        <div class="">
          6%
        </div>
      </div>
      <div class="pricing-info-table-row">
        <div class="">
          Profit Split
        </div>
        <div class="">
          80 - 90%
        </div>
      </div>
    </div>

    <UButton
      :ui="{ base: 'text-center' }"
      class="mx-auto block"
      size="xl"
      trailing-icon="hidden"
    >
      Add to Cart
    </UButton>
  </div>
</template>
