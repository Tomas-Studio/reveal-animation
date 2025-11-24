<script lang="ts" setup>

</script>

<template>
  <main>
    <header class="fixed top-0 left-0 p-8 w-[45%] flex items-center justify-between">
      <p class="uppercase font-geist text-sm">/ CG7349439</p>
      <p class="uppercase font-geist text-sm">Experiment_590</p>
    </header>

    <section class="pane relative w-full h-[600vh]">
      <div class="hero fixed top-0 left-0 w-full h-svh overflow-hidden">
        <div class="about-copy absolute left-0 top-1/2 -translate-y-1/2 w-full flex p-8 gap-16">
          <div class="copy-block flex-1 [&_p]:text-lg [&_p]:tracking-tight [&_p]:font-[450] [&_p]:leading-[1.2]">
            <p>
              I work in portrait photography with a focus on light, tone, and
              quiet expression. My approach is patient and intentional.
            </p>
          </div>
          <div class="copy-block flex-1 [&_p]:text-lg [&_p]:tracking-tight [&_p]:font-[450] [&_p]:leading-[1.2]">
            <p>
              I try to build images that feel honest, with enough breathing room
              for personality to settle into the frame.
            </p>
          </div>
          <div class="copy-block flex-1 [&_p]:text-lg [&_p]:tracking-tight [&_p]:font-[450] [&_p]:leading-[1.2]">
            <p>
              The final images aim to capture the shift between who they are and
              become the moment the shutter falls still.
            </p>
          </div>
        </div>
  
        <div class="marquee">
          <div class="marquee-track">
            <div class="marquee-item"><NuxtImg src="/images/img_1.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_2.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_3.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_4.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_5.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_6.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_7.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_8.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_9.jpg" /></div>
            <div class="marquee-item"><NuxtImg src="/images/img_10.jpg" /></div>
          </div>
        </div>
  
        <div class="scroll-indicator"></div>
      </div>
    </section>
  </main>
</template>