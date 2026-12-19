import { useCallback, useEffect, useState } from 'react'
import { PRESENTATION_SECTIONS } from '../data/presentationData'

export function usePresentationNavigation() {
  const [hasStarted, setHasStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isPaused, setIsPaused] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const totalSections = PRESENTATION_SECTIONS.length

  const startPresentation = useCallback(() => {
    setHasStarted(true)
    setIsPaused(false)
    setCurrentIndex(0)
  }, [])

  const nextSection = useCallback(() => {
    if (!hasStarted) return
    setDirection(1)
    setCurrentIndex((prev) => Math.min(prev + 1, totalSections - 1))
    setIsPaused(false)
  }, [hasStarted, totalSections])

  const prevSection = useCallback(() => {
    if (!hasStarted) return
    setDirection(-1)
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
    setIsPaused(false)
  }, [hasStarted])

  const goToSection = useCallback(
    (index: number) => {
      if (!hasStarted) return
      if (index < 0 || index >= totalSections || index === currentIndex) return
      setDirection(index > currentIndex ? 1 : -1)
      setCurrentIndex(index)
      setIsPaused(false)
    },
    [hasStarted, totalSections, currentIndex],
  )

  const togglePause = useCallback(() => {
    if (!hasStarted) return
    setIsPaused((prev) => !prev)
  }, [hasStarted])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // Fullscreen may be restricted in certain embedded environments
    }
  }, [])

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      }
    } catch {
      // Ignore if not in fullscreen
    }
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        void toggleFullscreen()
        return
      }

      if (e.key === 'Escape') {
        void exitFullscreen()
        return
      }

      if (!hasStarted) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          startPresentation()
        }
        return
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault()
        nextSection()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prevSection()
      } else if (e.key === ' ') {
        e.preventDefault()
        togglePause()
      }
    }

    const preventWheelScroll = (e: WheelEvent) => {
      e.preventDefault()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('wheel', preventWheelScroll, { passive: false })

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('wheel', preventWheelScroll)
    }
  }, [hasStarted, nextSection, prevSection, togglePause, toggleFullscreen, exitFullscreen, startPresentation])

  return {
    hasStarted,
    currentIndex,
    direction,
    isPaused,
    isFullscreen,
    totalSections,
    currentSection: PRESENTATION_SECTIONS[currentIndex],
    startPresentation,
    nextSection,
    prevSection,
    goToSection,
    togglePause,
    toggleFullscreen,
  }
}
