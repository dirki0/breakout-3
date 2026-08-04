<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  // email: z.email('Invalid email')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  email: undefined
})

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' })
  console.log(event.data)
}
</script>

<template>
  <div class="flex items-center">
    <UForm
      :schema="schema"
      :state="state"
      class="space-y-4"
      @submit="onSubmit"
    >
      <UFormField
        name="email"
      >
        <UInput
          v-model="state.email"
          size="xl"
          :ui="{ root: 'placeholder:text-xs', base: 'text-2xl rounded-none placeholder:text-xs ring-default/30 outline-primary/100 focus-visible:outline-1 ' }"
          class="ring-transparent"
          placeholder="Enter your email address"
        />
      </UFormField>

      <UButton
        size="xl"
        trailing-icon="i-lucide-arrow-right"
        type="submit"
      >
        Continue
      </UButton>
    </UForm>
  </div>
</template>
