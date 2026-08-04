<script setup lang="ts">
// import type { TabsItem } from '@nuxt/ui'
// import LogoDiscord from '~/assets/company_logos/discord.svg'
import type { TabsItem } from '@nuxt/ui'
import LogoDiscord from '~/assets/company_logos/discord.svg'

onMounted(() => {
  // const tl2 = gsap.timeline({
  // // yes, we can add it to an entire timeline!
  //   scrollTrigger: {
  //     trigger: '#features',
  //     // pin: true,
  //     start: 'top 90%', // when the top of the trigger hits the top of the viewport
  //     end: '+=500', // end after scrolling 500px beyond the start
  //     scrub: 1

  //   }
  // })

  // tl2.addLabel('star')
  //   .from('.icon.stag', { y: 20, duration: 2, delay: 1, stagger: 2, start: 'top 90%', end: '+=500px' })
  //   // .to('.stagg-0', { borderColor: 'var(--ui-highlighted)', color: 'var(--ui-highlighted)', yoyo: true, repeat: 1, duration: 4 })
  //   // .to('.stagg-1', { color: 'var(--ui-highlighted)', yoyo: true, repeat: 1, duration: 4 })
})
definePageMeta({
  // colorMode: 'dark'
})

const { data: page } = await useAsyncData('index', () => queryCollection('content').first())
// if (!page.value) {
//   throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
// }

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

const heroTitle = computed(() => {
  const [primary = '', ...secondaryParts] = (page.value?.title ?? '').split('\n')

  return {
    primary,
    secondary: secondaryParts.join(' ').trim()
  }
})

const items_tabs = ref<TabsItem[]>([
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
</script>

<template>
  <div
    v-if="page"
    class="landing"
  >
    <!-- Hero -->
    <section
      id="hero"
      class="page-section"
    >
      <div class="container">
        <h2 class="title">
          <span class="line-1">{{ heroTitle.primary }}</span>
          <br v-if="heroTitle.secondary">
          <div class="h-2" />
          <span
            v-if="heroTitle.secondary"
            class="text-primary line-2"
          >
            {{ heroTitle.secondary }}
          </span>
        </h2>
        <div class="description">
          {{ page.description }}
        </div>
        <div class="mx-auto">
          <UButton
            v-for="link in page.hero.links"
            :key="link.label"
            class=""
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            v-bind="link"
          />
        </div>
      </div>
    </section>

    <!-- Company Logos -->
    <section
      id="companyLogos"
    >
      <div class="container">
        <CompanyLogos />
      </div>
    </section>

    <!-- Features -->
    <section
      id="features"
      class=""
    >
      <div class="container">
        <div class="flex flex-col gap-12">
          <h2 class="title">
            {{ page.features.title }}
          </h2>
          <!-- <div
            v-gsap.whenVisible.stagger.from="{ opacity: 0.25, stagger: 20, start: 'top 10%', end: '+=800px' }"
            class="grid-custom"
          > -->
          <div class="grid-custom">
            <div
              v-for="(feature) in page.features.items"
              :key="feature.title"
              class="card min-h-64 lg:min-h-70 flex flex-col"
            >
              <UIcon
                :name="feature.icon"
                class="icon stag"
              />
              <div class="title mx-auto">
                {{ feature.title }}
              </div>
              <div class="description">
                {{ feature.description }}
              </div>
            </div>
          </div>

          <UButton
            to=""
            class="mx-auto"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
          >
            Choose an Evaluation
          </UButton>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing">
      <div class="container">
        <h2 class="title">
          {{ page.pricing.title }}
        </h2>
        <div class="border-none flex">
          <div class="w-24">
            <UTabs
              size="xs"
              orientation="vertical"
              variant="pill"
              :ui="{
                list: 'rounded-none bg-transparent border-[1.5px] border-current/15 flex flex-col gap-0',
                indicator: 'pricing-tabs-indicator',
                trigger: 'pricing-tabs-trigger'
              }"
              color="neutral"
              :content="false"
              :items="items_tabs"
              class="pricing-tabs w-full mb-6 mx-auto sticky top-18"
            />
          </div>
          <div class="w-full grid grid-cols-1 md:grid-cols-3 gap-x-3 gap-y-6">
            <div
              v-for="(option) in page.pricing.items"
              :key="option.title"
            >
              <PricingCard
                :title="option.title"
                :description="option.description"
                :price="option.price"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trader Steps -->
    <section id="traderSteps">
      <PropTrader
        :title="page.trader_steps.title"
        :description="page.trader_steps.description"
        :steps="page.trader_steps.items"
      />
    </section>

    <!-- Discord / Mailing List -->
    <section
      id="discord"
    >
      <div class="container">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="card discord lg:col-span-2">
            <div class="w-fit flex items-center gap-2">
              <h2 class="title">
                Join Our Discord
              </h2>
              <LogoDiscord
                class="h-5"
                :font-controlled="false"
              />
            </div>

            <div class="flex flex-col">
              <div class="description">
                Connect with our 20,000+ trader community for real-time updates, chart talk and 24/7 support.
              </div>
              <UButton
                class="z-1 mx-auto w-fit"
                size="xl"
                trailing-icon="i-lucide-arrow-right"
                type="submit"
              >
                Join Our Discord
              </UButton>
            </div>
          </div>

          <div class="card mail-list">
            <h3 class="title">
              Join Our Mailing List
            </h3>
            <EmailForm />
          </div>
        </div>
      </div>
    </section>

    <!-- Best Dashboard -->
    <section id="bestDashboard">
      <div class="container">
        <p class="headline text-center">
          {{ page.dashboard_features.headline }}
        </p>

        <div class="title">
          {{ page.dashboard_features.title }}
        </div>

        <div class="description">
          {{ page.dashboard_features.description }}
        </div>

        <div class="features rounded-2xl py-12">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 px-6">
            <div
              v-for="(feature) in page.dashboard_features.items"
              :key="feature.title"
              class="dashboard-feature px-2 py-2 flex items-start rounded-lg"
            >
              <UIcon
                name="i-lucide-check"
                class="icon size-4 mt-1 mr-1"
              />
              <p>{{ feature.title }}</p>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap justify-center gap-3">
          <a
            class="apple-store-link"
            href="https://apps.apple.com/us/app/breakout-prop-firm-trading/id6757760188"
            target="_blank"
          >
            <img src="/images/applestore.svg">
          </a>
          <a
            class="google-store-link"
            to="https://play.google.com/store/apps/details?id=com.breakoutprop.app"
            target="_blank"
          >
            <img src="/images/googleplay.svg">
          </a>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq">
      <div class="container">
        <h2 class="title">
          {{ page.faq.title }}
        </h2>

        <div class="description px-6 lg:px-0">
          {{ page.faq.description }}
        </div>
        <div class="lg:p-12 p-4 border-[1.5px] border-default/10">
          <FaqSection />
        </div>
      </div>
    </section>

    <section id="trustPilot">
      <div class="container">
        <TrustPilotReviews />
      </div>
    </section>

    <section id="disclosures">
      <div class="container">
        <div class="py-3">
          <h4 class="text-xs/4 text-muted mb-2 tracking-wide">
            {{ page.disclosures.title }}
          </h4>
          <p class="text-[10px]/4 text-muted">
            {{ page.disclosures.body }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
