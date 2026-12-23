import { useCallback, useEffect, useRef, useState } from "react"

export const useActiveStep = (stepCount: number) => {

  const [activeStep, setActiveStep] = useState<number>(-1)
  const steps = useRef<(HTMLElement | null)[]>([])

  const register = useCallback((index: number) => (step: HTMLElement | null) => { steps.current[index] = step }, [])

  useEffect(() => {
    const nodes = steps.current
    const reached: boolean[] = Array(stepCount).fill(false)

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const index = nodes.indexOf(entry.target as HTMLElement)
        const isAbove = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0)
        reached[index] = entry.isIntersecting || isAbove
      })
      setActiveStep(reached.lastIndexOf(true))
    }, { rootMargin: '0px 0px -25% 0px' })
    nodes.forEach(node => node && observer.observe(node))

    return () => observer.disconnect()
  }, [stepCount])
  
  return { activeStep, register }
}