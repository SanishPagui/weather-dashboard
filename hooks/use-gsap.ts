"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGSAP() {
  const ctx = useRef<gsap.Context>()

  useEffect(() => {
    ctx.current = gsap.context(() => {})
    return () => ctx.current?.revert()
  }, [])

  return ctx.current
}

export function useFadeInUp(trigger?: string, delay = 0) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    gsap.set(element, { y: 50, opacity: 0 })

    const animation = gsap.to(element, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay,
      ease: "power2.out",
    })

    if (trigger) {
      ScrollTrigger.create({
        trigger: trigger,
        start: "top 80%",
        animation: animation,
        toggleActions: "play none none reverse",
      })
    }

    return () => {
      animation.kill()
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [trigger, delay])

  return ref
}

export function useSlideInLeft(delay = 0) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    gsap.set(element, { x: -100, opacity: 0 })

    const animation = gsap.to(element, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      delay,
      ease: "power2.out",
    })

    return () => animation.kill()
  }, [delay])

  return ref
}

export function useSlideInRight(delay = 0) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    gsap.set(element, { x: 100, opacity: 0 })

    const animation = gsap.to(element, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      delay,
      ease: "power2.out",
    })

    return () => animation.kill()
  }, [delay])

  return ref
}

export function useScaleIn(delay = 0) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    gsap.set(element, { scale: 0.8, opacity: 0 })

    const animation = gsap.to(element, {
      scale: 1,
      opacity: 1,
      duration: 0.6,
      delay,
      ease: "back.out(1.7)",
    })

    return () => animation.kill()
  }, [delay])

  return ref
}

export function useCountUp(endValue: number, duration = 2, delay = 0) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const obj = { value: 0 }

    const animation = gsap.to(obj, {
      value: endValue,
      duration,
      delay,
      ease: "power2.out",
      onUpdate: () => {
        if (element) {
          element.textContent = Math.round(obj.value).toString()
        }
      },
    })

    return () => animation.kill()
  }, [endValue, duration, delay])

  return ref
}

export function useFloatingAnimation() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    const animation = gsap.to(element, {
      y: -10,
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
    })

    return () => animation.kill()
  }, [])

  return ref
}

export function usePulseAnimation() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    const animation = gsap.to(element, {
      scale: 1.05,
      duration: 1.5,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
    })

    return () => animation.kill()
  }, [])

  return ref
}
