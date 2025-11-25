<script lang="ts" setup>
const { 
  $gsap: gsap, 
  $lenis: lenis, 
  $SplitText: SplitText, 
  $ScrollTrigger: ScrollTrigger
} = useNuxtApp()

const targetVelocity = ref(0)
const marqueePosition = ref(0)
const smoothVelocity = ref(0)
const overlapCount = ref(3)
const indicator = useTemplateRef('scroll-indicator')
const track = useTemplateRef('marquee-track')

const getWordProgress = (phaseProgress: number, wordIndex: number, totalWords: number) => {
  const totalLength = 1 + overlapCount.value / totalWords
  const scale =
    1 /
    Math.min(
      totalLength,
      1 + (totalWords - 1) / totalWords + overlapCount.value / totalWords
    )

  const startTime = (wordIndex / totalWords) * scale
  const endTime = startTime + (overlapCount.value / totalWords) * scale
  const duration = endTime - startTime

  if (phaseProgress <= startTime) return 0
  if (phaseProgress >= endTime) return 1
  return (phaseProgress - startTime) / duration
}

const animateBlock = (outBlock: SplitText, inBlock: SplitText, phaseProgress: number) => {
  outBlock.words.forEach((word, i) => {
    const progress = getWordProgress(phaseProgress, i, outBlock.words.length)
    gsap.set(word, { yPercent: progress * 100 })
  })
  
  inBlock.words.forEach((word, i) => {
    const progress = getWordProgress(phaseProgress, i, inBlock.words.length)
    gsap.set(word, { yPercent: 100 - progress * 100 })
  })
}

onMounted(() => {
  lenis.on('scroll', (e) => {
    targetVelocity.value = Math.abs(e.velocity) * 0.02
    ScrollTrigger.update()
  })

  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  const textBlocks = gsap.utils.toArray(".copy-block p")
  const splitInstances = textBlocks.map((block) => SplitText.create(block as gsap.DOMTarget, { type: 'words', mask: 'words' }))

  gsap.set(splitInstances[1]!.words, { yPercent: 100 })
  gsap.set(splitInstances[2]!.words, { yPercent: 100 })

  const items = gsap.utils.toArray(".marquee-item")
  items.forEach((item) => track.value!.appendChild((item as Element).cloneNode(true)))

  gsap.ticker.add(() => {
    smoothVelocity.value += (targetVelocity.value - smoothVelocity.value) * 0.5;

    const baseSpeed = 0.45;
    const speed = baseSpeed + smoothVelocity.value * 9;

    marqueePosition.value -= speed;

    const trackWidth = track.value!.scrollWidth / 2;
    if (marqueePosition.value <= -trackWidth) {
      marqueePosition.value = 0;
    }

    gsap.set(track.value!, { x: marqueePosition.value });

    targetVelocity.value *= 0.9;
  })

  ScrollTrigger.create({
    trigger: ".pane",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      const scrollProgress = self.progress

      gsap.set(indicator.value, { "--progress": scrollProgress })

      if (scrollProgress <= 0.5) {
        const phase1 = scrollProgress / 0.5
        animateBlock(splitInstances[0]!, splitInstances[1]!, phase1)
      } else {
        const phase2 = (scrollProgress - 0.5) / 0.5
        gsap.set(splitInstances[0]!.words, { yPercent: 100 })
        animateBlock(splitInstances[1]!, splitInstances[2]!, phase2)
      }
    },
  })
})

</script>

<template>
  <main>
    <header class="fixed top-0 left-0 p-8 w-[45%] z-2 flex items-center justify-between">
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
          <div ref="marquee-track" class="marquee-track">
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
  
        <div ref="scroll-indicator" class="scroll-indicator"></div>
      </div>
    </section>
  </main>
</template>