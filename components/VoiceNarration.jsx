'use client'

import { useEffect, useRef } from 'react'
import profile from '@/data/profile.json'

export default function VoiceNarration() {
  const hasSpokenRef = useRef(false)
  const endMessageRef = useRef(false)
  const isMountedRef = useRef(false)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      window.speechSynthesis.cancel()
    }
  }, [])

  // Welcome message on page load (fire once)
  useEffect(() => {
    if (!isMountedRef.current) return
    
    const timer = setTimeout(() => {
      if (hasSpokenRef.current) return
      if ('speechSynthesis' in window) {
        // Cancel any previous speech
        window.speechSynthesis.cancel()
        
        const welcomeMessage = `Hi, welcome to my profile. This is Medisetti Prudhvi`
        
        const utterance = new SpeechSynthesisUtterance(welcomeMessage)
        utterance.rate = 0.9
        utterance.pitch = 1.0
        utterance.volume = 1.0
        
        window.speechSynthesis.speak(utterance)
        hasSpokenRef.current = true
      }
    }, 500) // Delay to ensure proper initialization

    return () => clearTimeout(timer)
  }, [])

  // Listen for scroll to end to play closing message
  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return

    const handleScroll = () => {
      if (!isMountedRef.current || endMessageRef.current) return
      
      const scrollPercentage = (main.scrollTop + main.clientHeight) / main.scrollHeight
      
      // Trigger at 95% scroll
      if (scrollPercentage > 0.95) {
        window.speechSynthesis.cancel()
        
        const closingMessage = `I hope I reached your expectations. Any doubts? Email me at ${profile.email} and let's talk`
        
        const utterance = new SpeechSynthesisUtterance(closingMessage)
        utterance.rate = 0.9
        utterance.pitch = 1.0
        utterance.volume = 1.0
        
        window.speechSynthesis.speak(utterance)
        endMessageRef.current = true
      }
    }

    main.addEventListener('scroll', handleScroll, { passive: true })
    return () => main.removeEventListener('scroll', handleScroll)
  }, [])

  return null
}

