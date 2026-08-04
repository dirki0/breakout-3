<script setup lang="ts">
import type { PricingPlanProps, TabsItem } from '@nuxt/ui'

const items = ref<TabsItem[]>([
  {
    label: '$5K',
    content: 'This is the account content.'
  },
  {
    label: '$10K',
    content: 'This is the password content.'
  },
  {
    label: '$25K',
    content: 'This is the password content.'
  },
  {
    label: '$50K',
    content: 'This is the password content.'
  },
  {
    label: '$100K',
    content: 'This is the password content.'
  },
  {
    label: '$200K',
    content: 'This is the password content.'
  }
])
const plans = ref<PricingPlanProps[]>([
  {
    title: 'Solo',
    description: 'Tailored for indie hackers.',
    price: '$249',
    features: [
      'One developer',
      'Lifetime access'
    ],
    button: {
      label: 'Add to Cart'
    }
  },
  {
    title: 'Startup',
    description: 'Best suited for small teams.',
    price: '$499',
    features: [
      'Up to 5 developers',
      'Everything in Solo'
    ],
    button: {
      label: 'Add to Cart'
    }
  },
  {
    title: 'Organization',
    description: 'Ideal for larger teams and organizations.',
    price: '$999',
    features: [
      'Up to 20 developers',
      'Everything in Startup'
    ],
    button: {
      label: 'Add to Cart'
    }
  }
])
</script>

<template>
  <UTabs
    :content="false"
    :items="items"
    class="w-full mb-6"
  />

  <UPricingPlans :plans="plans" />

  <UPricingPlan
    title="Solo"
    description="For bootstrappers and indie hackers."
    price="$249"
    :features="[
      'One developer',
      'Unlimited projects',
      'Access to GitHub repository',
      'Unlimited patch & minor updates',
      'Lifetime access'
    ]"
  >
    asdfa
    <UButton
      size="xl"
      trailing-icon="i-lucide-arrow-right"
    >
      abc
    </UButton>
  </UPricingPlan>
</template>
