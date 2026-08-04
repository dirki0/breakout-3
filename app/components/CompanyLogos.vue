<script setup lang="ts">
import LogoBlockworks from '~/assets/company_logos/blockworks_logo.svg'
import LogoDecrypt from '~/assets/company_logos/decrypt_logo.svg'
import LogoFinanceMagnates from '~/assets/company_logos/finance_magnates.svg'
import LogoNasdaq from '~/assets/company_logos/nasdaq_logo.svg'
import LogoTheBlock from '~/assets/company_logos/theblock_logo.svg'
import LogoYahoo from '~/assets/company_logos/yahoo_finance.svg'
</script>

<template>
  <div class="grid lg:grid-cols-6 grid-cols-3 sm:grid-cols-3 gap-y-6 gap-x-6 items-center">
    <LogoFinanceMagnates
      class="w-18 sm:w-27 mx-auto px-4"
      :font-controlled="false"
    />
    <LogoBlockworks
      class="w-24 sm:w-36 mx-auto px-4"
      :font-controlled="false"
    />
    <LogoDecrypt
      class="w-24 sm:w-36 mx-auto px-4"
      :font-controlled="false"
    />
    <LogoTheBlock
      class="w-24 sm:w-36 mx-auto px-4"
      :font-controlled="false"
    />
    <LogoNasdaq
      class="w-24 sm:w-36 mx-auto px-4"
      :font-controlled="false"
    />
    <LogoYahoo
      class="w-24 sm:w-36 mx-auto px-4"
      :font-controlled="false"
    />
  </div>
</template>
