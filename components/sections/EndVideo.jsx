'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from '@/lib/gsap'
import profile from '@/data/profile.json'
import styles from '@/styles/sections/VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('@/components/three/CinematicLayer'), { ssr: false })

export default function EndVideo() {
  const videoRef    = useRef(null)
  const containerRef = useRef(null)

  // muted state drives icon only - DOM muted property is controlled exclusively via ref
  const [muted,    setMuted]    = useState(true)
  const [playing,  setPlaying]  = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.matchMedia('(max-width: 767px)').matches)
  }, [])

  // Video fade-in and auto-unmute only when visible
  useEffect(() => {
    const v = videoRef.current
    const container = containerRef.current
    if (!v || !container) return

    // Start muted
    v.muted = true

    // Use IntersectionObserver to detect when section is visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Section is visible - auto-unmute after 2 seconds
            const timeout = setTimeout(() => {
              v.muted = false
              v.volume = 1
              setMuted(false)
              // Auto-play with audio
              v.play().catch(() => {})
            }, 2000)

            return () => clearTimeout(timeout)
          } else {
            // Section is not visible - pause and mute
            v.pause()
            v.muted = true
            setMuted(true)
            setPlaying(false)
          }
        })
      },
      { threshold: 0.3 } // Trigger when 30% of section is visible
    )

    observer.observe(container)

    const t = gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' })

    return () => {
      t.kill()
      observer.unobserve(container)
      observer.disconnect()
    }
  }, [])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (playing) { v.pause(); setPlaying(false) }
    else         { v.play();  setPlaying(true)  }
  }

  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <section ref={containerRef} className={styles.section}>

      {/* Blurred ambient background */}
      <video
        src="/assets/end.mp4"
        autoPlay muted playsInline
        aria-hidden="true"
        className={styles.bgVideo}
      />

      {/* Main end video */}
      <video
        ref={videoRef}
        data-testid="end-video"
        src="/assets/end.mp4"
        muted playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={styles.mainVideo}
      />

      {/* Cinematic gradient overlay */}
      <div className={styles.overlay} />

      {/* Three.js cinematic bokeh layer (desktop only) */}
      {!isMobile && <CinematicLayer />}

      {/* Landing text */}
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>Thank You for Visiting!</p>
        <h1 className={styles.name}>
          {profile.name.first}<br />{profile.name.last}
        </h1>
        <p className={styles.role}>Let's Connect & Build Something Great Together</p>
      </div>

      {/* Paused overlay */}
      {!playing && (
        <button className={styles.playOverlay} onClick={togglePlay} aria-label="Play video">
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
            <circle cx="36" cy="36" r="35" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
            <polygon points="29,20 56,36 29,52" fill="white" />
          </svg>
        </button>
      )}

      {/* Controls (bottom-right) */}
      <div className={styles.controls}>
        <button className={styles.ctrlBtn} onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
          {playing
            ? /* Pause icon */
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <rect x="2" y="1" width="4" height="12" rx="1" />
                <rect x="8" y="1" width="4" height="12" rx="1" />
              </svg>
            : /* Play icon */
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <polygon points="2,1 13,7 2,13" />
              </svg>
          }
        </button>

        <button className={styles.ctrlBtn} onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted
            ? /* Muted icon */
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M2 5.5h2.5L8 3v10l-3.5-2.5H2V5.5z" fill="currentColor" stroke="none" />
                <line x1="10" y1="5" x2="14" y2="11" />
                <line x1="14" y1="5" x2="10" y2="11" />
              </svg>
            : /* Sound icon */
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M2 5.5h2.5L8 3v10l-3.5-2.5H2V5.5z" fill="currentColor" stroke="none" />
                <path d="M10.5 5.5C11.8 6.5 12.5 7.2 12.5 8s-.7 1.5-2 2.5" />
                <path d="M12 3.5C14 5 15 6.4 15 8s-1 3-3 4.5" />
              </svg>
          }
        </button>
      </div>

    </section>
  )
}
