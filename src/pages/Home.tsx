import React, { useState, useEffect, useRef } from 'react'
import HeroVideo from '@/components/home/HeroVideo'
import LoveStories from '@/components/LoveStories'
import CollageCarousel from '@/components/CollageCarousel'
import EternalMoments from '@/components/EternalMoments'
import ScrollGallery from '@/components/ScrollGallery'
// import ServicesShowcase from '../component/ServicesShowcase'

const Home = () => {
  const isDark = false // revert to original light theme
  const [showNav, setShowNav] = useState(true)

  // Hide navbar after leaving the hero (first viewport)
  useEffect(() => {
    const onScroll = () => {
      setShowNav(window.scrollY < window.innerHeight * 0.8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleAudio = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play()
    } else {
      audio.pause()
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => setIsPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  return (
    <div className={'min-h-screen bg-gradient-to-br from-slate-50 via-stone-100 to-slate-50 text-slate-900 transition-colors duration-700 ease-in-out'}>
      <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&display=swap" rel="stylesheet" />

      
      {/* Full-screen hero video */}
      <HeroVideo isDark={isDark} />
      
      {/* Welcome Section removed per request */}


      {/* Services Showcase - slider with background heading */}
      {/* <ServicesShowcase /> */}

      <LoveStories/>

      <section className="relative w-full" id="gallery">
        <CollageCarousel />
      </section>

      
      <EternalMoments />
      
      <ScrollGallery />

      {/* Global audio element */}
      <audio ref={audioRef} src="/audio.mp3" preload="auto"></audio>

      {/* Enhanced Vinyl Record - Bottom Right (play/pause) */}
      <button onClick={toggleAudio} className="fixed bottom-8 right-8 z-50 vinyl-container" aria-label={isPlaying ? 'Pause' : 'Play'}>
        <div className={`relative w-20 h-20 ${isPlaying ? 'animate-spin-fast' : ''} hover:animate-spin-faster transition-all duration-500 hover:scale-110`}>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 vinyl-glow">
            <div className="absolute inset-2 rounded-full border border-slate-500/40"></div>
            <div className="absolute inset-3 rounded-full border border-slate-500/30"></div>
            <div className="absolute inset-4 rounded-full border border-slate-600/25"></div>
            <div className="absolute inset-5 rounded-full border border-slate-600/20"></div>
            <div className="absolute inset-6 rounded-full border border-slate-600/15"></div>
            <div className="absolute inset-7 rounded-full border border-slate-600/10"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-red-800 shadow-inner">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-slate-900"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-sm font-bold opacity-90 animate-note-spin">♪</span>
              </div>
            </div>
            <div className="absolute top-2 left-3 w-5 h-5 rounded-full bg-white/20"></div>
            <div className="absolute top-4 right-5 w-2 h-2 rounded-full bg-white/15"></div>
            <div className="absolute bottom-5 left-6 w-1 h-1 rounded-full bg-white/25"></div>
          </div>
        </div>
      </button>

      <style>{`
        @keyframes spin-fast { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spin-faster { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-fast { animation: spin-fast 3s linear infinite; }
        .animate-spin-faster { animation: spin-faster 1.5s linear infinite; }
        .vinyl-glow { box-shadow: none; }
        .vinyl-container:hover .vinyl-glow { box-shadow: 0 0 30px rgba(0,0,0,.4), 0 0 60px rgba(156,163,175,.2), 0 0 80px rgba(239,68,68,.1), inset 0 2px 6px rgba(255,255,255,.15); }
        .cinzel-font { font-family: 'Cinzel', serif; }
        * { font-family: 'Cinzel', serif; }
      `}</style>
    </div>
  )
}

export default Home