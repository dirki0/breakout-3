<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

defineProps<{
  title: string
  description: string
}>()
const items = ref<AccordionItem[]>([

  {
    label: 'Can anyone get funded?',
    content: 'Yes, any trader can take an evaluation and get funded. Regional restrictions apply'
  },
  {
    label: 'How quickly can I get funded?',
    content: 'You can get funded in one trade with our 1-step evaluation. The only requirement is to reach the profit target while staying within the drawdown limits.'
  },
  {
    label: 'Do I need to deposit my own capital?',
    content: 'No, your only cost is the evaluation fee.'
  },
  {
    label: 'How often can I withdraw?',
    content: 'Payouts (withdrawing funded account profits) can be requested on-demand, 24/7 and are normally processed within 24 hours.'
  },
  {
    label: 'Do you accept crypto?',
    content: 'Yes. We accept crypto payments for evaluation purchases and payouts are issued exclusively via USDC using the Ethereum network (ERC-20).'
  },
  {
    label: 'Does Breakout have any trading resources?',
    content: 'Yes. We actively encourage our traders to improve their skills. A full, free trading course is available for all traders.'
  }
])

// defineProps<{
//   items: AccordionItem[]
// }>()
</script>

<template>
  <div class="container">
    <h2 class="title">
      {{ title }}
    </h2>

    <div class="description px-6 lg:px-0">
      {{ description }}
    </div>
    <div class="lg:p-12 p-4 border-[1.5px] border-default/10">
      <div class="text-center lg:text-left">
        <h3 class="text-xl font-semibold">
          Frequently Asked Questions
        </h3>
        <p class="mb-6">
          We have an extensive <a
            class="underline"
            href="#"
          >FAQ section</a> that explains the rules in detail.
        </p>
      </div>
      <div class="w-full my-6 mx-auto border-[0.5px] border-default/10">
        <div class="grid-custom">
          <div
            v-for="(item) in items"
            :key="item.label"
            class="card flex flex-col"
          >
            <div class="title mx-auto">
              {{ item.label }}
            </div>
            <div class="description">
              {{ item.content }}
            </div>
          </div>
        </div>
        <UAccordion
          class="faq-accordion lg:hidden"
          :ui="{ label: 'faq-accordion-label text-base/5 lg:text-2xl', body: 'text-base lg:text-2xl px-2', item: 'faq-accordion-item' }"
          type="multiple"
          :items="items"
        />
      </div>
      <div class="need-more-help my-12 mx-auto w-auto text-center">
        <h3 class="text-xl font-semibold">
          Need More Help?
        </h3>
        <p class="mb-6">
          We have an in-house support team to assist with all inquiries.
        </p>
        <UButton
          size="xl"
          trailing-icon="i-lucide-arrow-right"
          to="#"
          target="_blank"
        >
          Contact Support
        </UButton>
      </div>
    </div>
  </div>
</template>
