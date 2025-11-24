import { gsap } from 'gsap'
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(SplitText, CustomEase)

  gsap.defaults({
    ease: 'power2.out',
    duration: 0.8,
  })

  CustomEase.create(
    "hop",
    "M0,0 C0.071,0.505 0.192,0.726 0.318,0.852 0.45,0.984 0.504,1 1,1"
  );

  return {
    provide: {
      gsap,
      SplitText, 
      CustomEase
    },
  }
})
