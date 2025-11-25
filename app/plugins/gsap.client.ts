import { gsap } from 'gsap'
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from 'lenis'

export default defineNuxtPlugin(() => {
  onNuxtReady(async () => {})
  gsap.registerPlugin(SplitText, ScrollTrigger)

  gsap.defaults({
    ease: 'power2.out',
    duration: 0.8,
  })

  const router = useRouter()
  router.afterEach(() => {
    ScrollTrigger.refresh()
  })

  const lenis = new Lenis()

  return {
    provide: {
      gsap,
      lenis,
      SplitText, 
      ScrollTrigger
    },
  }
})
