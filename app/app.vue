<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'en', class: 'font-sans scroll-smooth touch-manipulation' },
  bodyAttrs: { class: 'antialiased font-sans bg-[#0f0f0f] text-white' },
  link: [{ rel: 'icon', href: '/to.png' }],
})

useSeoMeta({
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  title: 'Infinite Marquee By Tunji Olakunle',
  // titleTemplate: '%s • Tunji Olakunle',
  description: 'Infinite Marquee By Tunji Olakunle',
  ogSiteName: 'Infinite Marquee By Tunji Olakunle',
  ogTitle: 'Infinite Marquee By Tunji Olakunle',
  twitterImage: 'https://tjomas.co/ogImage.webp',
  twitterCard: 'summary_large_image',
  twitterSite: '@TunjiOlakunle',
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>
