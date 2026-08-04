<script setup lang="ts">

</script>

<template>
  <div class="container">
    <div class="flex items-center">
      <div class="left">
        <h2 class="title">
          What we promise:
          <span class="highlight">Fair rules,</span> <span class="highlight">fast payouts,</span> public proof.
        </h2>
        <p class="description">
          Most prop firms bury you in rules and make it hard to get paid, even when you follow them.
        </p>
        <div>
          We do the opposite:

          24/7 payouts, on-demand
          Just two loss limits to manage
          No consistency rules, minimum trading days, or time limits

          Instead of punishing great traders, we put them on a live leaderboard and share real-time wins on Discord.
        </div>
        <div class=" flex flex-col items-center">
          <UButton
            to=""
            class="mx-auto"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
          >
            See Pricing
          </UButton>
          View the leaderboard
          Check #payouts in Discord
        </div>
      </div>
      <div class="bg-radial from-current/40 from-0% to-75% to-transparent bg-contain w-1/2">
        <NuxtImg
          class="h-210 mx-auto py-12"
          src="/images/mockups/payout.png"
        />
      </div>
    </div>
  </div>
</template>
