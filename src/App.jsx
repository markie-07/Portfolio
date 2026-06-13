import { useState, useEffect, useRef } from 'react'
import './App.css'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}

function RevealSection({ children, className = '', ...props }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`} {...props}>
      {children}
    </div>
  )
}





const projectCategories = {
  'Web Development and UI/UX Design': [
    {
      title: 'E-Commerce Platform',
      desc: 'A high-performance online store with real-time inventory management, payment integration, and admin dashboard.',
      tags: ['React', 'Node.js', 'MySQL', 'Stripe'],
      color: '#8b5cf6',
      image: '/project-ecommerce.png',
    },
    {
      title: 'Analytics Dashboard',
      desc: 'Real-time data visualization platform for financial analytics with interactive charts and automated reporting.',
      tags: ['TypeScript', 'D3.js', 'Express', 'PostgreSQL'],
      color: '#6366f1',
      image: '/project-analytics.png',
    },
    {
      title: 'Task Management Suite',
      desc: 'Collaborative project management tool featuring kanban boards, team chat, and automated workflow triggers.',
      tags: ['React', 'Laravel', 'WebSockets', 'Redis'],
      color: '#a78bfa',
      image: '/project-taskmanager.png',
    },
    {
      title: 'Student Portal System',
      desc: 'Full-stack student information system with enrollment, grading, class scheduling, and role-based access control.',
      tags: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
      color: '#7c3aed',
      image: '/project-studentportal.png',
    },
  ],
  'UI/UX Design': [
    {
      title: 'Mobile Banking App',
      desc: 'Clean and intuitive mobile banking interface with biometric login, transaction history, and budget tracking features.',
      tags: ['Figma', 'Prototyping', 'Design System'],
      color: '#f472b6',
      image: '/project-taskmanager.png',
    },
    {
      title: 'Health Tracker UI',
      desc: 'Modern health and fitness dashboard with daily activity visualization, meal planning, and goal progress tracking.',
      tags: ['Figma', 'User Research', 'Wireframing'],
      color: '#34d399',
      image: '/project-analytics.png',
    },
    {
      title: 'Social Media Redesign',
      desc: 'Complete redesign of a social media platform focusing on content discovery, accessibility, and reduced screen time.',
      tags: ['Adobe XD', 'UI Audit', 'A/B Testing'],
      color: '#60a5fa',
      image: '/project-ecommerce.png',
    },
  ],
}
const categoryKeys = Object.keys(projectCategories)

const categoryData = {
  'Web Development and UI/UX Design': {
    title: 'Web Development and UI/UX Design',
    tagline: 'Enterprise Solutions & Dynamic Portals',
    desc: 'High-performance administrative systems, secure full-stack portals, and database integrations built with modern frameworks.',
    image: '/project-studentportal.png',
    color: '#8b5cf6',
    accentColor: '#8b5cf6',
  },
  'UI/UX Design': {
    title: 'UI/UX Design',
    tagline: 'Fluid Experiences & Elegant Layouts',
    desc: 'User-centric designs, interactive prototypes, and accessible wireframes that deliver delightful and intuitive experiences.',
    image: '/project-analytics.png',
    color: '#f472b6',
    accentColor: '#f472b6',
  }
}

const staticParticles = Array.from({ length: 30 }).map(() => ({
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: `${Math.random() * 4 + 1}px`,
  duration: `${Math.random() * 20 + 10}s`,
  delay: `${Math.random() * -20}s`,
  opacity: Math.random() * 0.5 + 0.15,
}))

const staticSupernovaStars = Array.from({ length: 35 }).map(() => ({
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: `${Math.random() * 3 + 1}px`,
  dur: `${Math.random() * 4 + 2}s`,
  delay: `${Math.random() * -4}s`,
}))

function Particles() {
  return (
    <div className="particles">
      {staticParticles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            '--x': p.x,
            '--y': p.y,
            '--size': p.size,
            '--duration': p.duration,
            '--delay': p.delay,
            '--opacity': p.opacity,
          }}
        />
      ))}
    </div>
  )
}

function App() {
  const [navVisible, setNavVisible] = useState(false)
  const [visualProgress, setVisualProgress] = useState(0)
  const visualProgressRef = useRef(0)
  const heroContainerRef = useRef(null)
  const scrollProgressRef = useRef(0)

  // Carousel state
  const [activeCategory, setActiveCategory] = useState('Web Development and UI/UX Design')
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isCategoryRevealed, setIsCategoryRevealed] = useState(false)

  const currentProjects = projectCategories[activeCategory] || []

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setCarouselIndex(0)
    setSelectedProject(null)
  }

  const handleDeckWheel = (e) => {
    if (isCategoryRevealed) return
    const activeIdx = categoryKeys.indexOf(activeCategory)
    if (e.deltaY > 0) {
      if (activeIdx < categoryKeys.length - 1) {
        handleCategoryChange(categoryKeys[activeIdx + 1])
      }
    } else if (e.deltaY < 0) {
      if (activeIdx > 0) {
        handleCategoryChange(categoryKeys[activeIdx - 1])
      }
    }
  }

  const handleCarouselNav = (dir) => {
    setCarouselIndex(prev => {
      const len = (projectCategories[activeCategory] || []).length
      if (dir === 'left') return prev <= 0 ? len - 1 : prev - 1
      return prev >= len - 1 ? 0 : prev + 1
    })
    setSelectedProject(null)
  }

  const handleCardClick = (project, idx) => {
    if (idx === carouselIndex) {
      setSelectedProject(prev => prev?.title === project.title ? null : project)
    } else {
      setCarouselIndex(idx)
      setSelectedProject(null)
    }
  }

  useEffect(() => {
    let animId
    const tick = () => {
      const target = scrollProgressRef.current
      setVisualProgress(prev => {
        const diff = target - prev
        let next
        if (Math.abs(diff) < 0.0001) {
          next = target
        } else {
          next = prev + diff * 0.08 // Damping factor: adjust for buttery smooth feel
        }
        visualProgressRef.current = next
        return next
      })
      animId = requestAnimationFrame(tick)
    }
    animId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animId)
  }, [])

  const scrollProgress = visualProgress;

  // Custom smooth scroll for controlled duration
  const smoothScrollTo = (target, duration, easing = 'out') => {
    const start = window.scrollY
    const change = target - start
    let startTime = null

    const animateScroll = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      let ease
      if (easing === 'inout') {
        // Ease in-out quadratic — smooth slow start without looking frozen
        ease = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2
      } else {
        // Ease out cubic (default for other zones)
        ease = 1 - Math.pow(1 - progress, 3)
      }
      
      window.scrollTo(0, start + change * ease)

      if (elapsed < duration) {
        requestAnimationFrame(animateScroll)
      }
    }

    requestAnimationFrame(animateScroll)
  }

  useEffect(() => {
    let isScrolling = false

    const handleScroll = () => {
      const container = heroContainerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const containerHeight = container.offsetHeight - window.innerHeight
      const progress = Math.min(1, Math.max(0, -rect.top / containerHeight))
      scrollProgressRef.current = progress

      // Only trigger nav state change when needed to avoid heavy render flood
      const nextNavVisible = progress >= 0.12
      setNavVisible(prev => {
        if (prev !== nextNavVisible) return nextNavVisible
        return prev
      })
    }

    const handleWheel = (e) => {
      if (isScrolling) {
        if (e.cancelable) e.preventDefault()
        return
      }
      const currentProgress = scrollProgressRef.current

      // Block all manual downward scrolling in the Tech Stack/Explosion range
      if (e.deltaY > 0 && currentProgress >= 0.910 && currentProgress < 0.998) {
        if (e.cancelable) e.preventDefault()
        
        // If they scroll down in the trigger zone, launch the cinematic
        if (currentProgress >= 0.940 && currentProgress < 0.980) {
          const container = heroContainerRef.current
          if (!container) return
          const containerHeight = container.offsetHeight - window.innerHeight
          
          isScrolling = true
          smoothScrollTo(0.998 * containerHeight, 14500, 'out')
          setTimeout(() => { isScrolling = false }, 15000)
        }
        return
      }

      // Detect downward scroll intent
      if (e.deltaY > 0) {
        const container = heroContainerRef.current
        if (!container) return
        const containerHeight = container.offsetHeight - window.innerHeight

        // Zone 1: Welcome -> Profile
        if (currentProgress < 0.10) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          smoothScrollTo(0.26 * containerHeight, 2500)
          setTimeout(() => { isScrolling = false }, 3000)
        }
        // Zone 2: Profile -> About
        else if (currentProgress >= 0.22 && currentProgress < 0.34) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          // Land on About section (now shifted to 0.78 for staggered reveal)
          smoothScrollTo(0.78 * containerHeight, 4500)
          setTimeout(() => { isScrolling = false }, 5000)
        }
        // Zone 3: About -> Full cinematic journey to Tech Stack (ONE auto-scroll)
        else if (currentProgress >= 0.80 && currentProgress < 0.90) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          smoothScrollTo(0.950 * containerHeight, 5500)
          setTimeout(() => { isScrolling = false }, 6000)
        }
        // Zone 4: Tech Stack -> Supernova -> Darkness -> Stars -> Projects
        else if (currentProgress >= 0.946 && currentProgress < 0.960) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          smoothScrollTo(0.998 * containerHeight, 9000, 'out')
          setTimeout(() => { isScrolling = false }, 9500)
        }
      }
    }

    let touchStartY = 0

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY
    }

    const handleTouchMove = (e) => {
      if (isScrolling) {
        if (e.cancelable) e.preventDefault()
        return
      }
      const currentProgress = scrollProgressRef.current
      
      const touchEndY = e.touches[0].clientY
      const deltaY = touchStartY - touchEndY

      // Block all manual downward swipes in the Tech Stack/Explosion range
      if (deltaY > 10 && currentProgress >= 0.910 && currentProgress < 0.998) {
        if (e.cancelable) e.preventDefault()
        
        // Trigger cinematic if in range
        if (currentProgress >= 0.940 && currentProgress < 0.980) {
          const container = heroContainerRef.current
          if (!container) return
          const containerHeight = container.offsetHeight - window.innerHeight
          
          isScrolling = true
          smoothScrollTo(0.998 * containerHeight, 14500, 'out')
          setTimeout(() => { isScrolling = false }, 15000)
        }
        return
      }

      // Detect swipe up (scroll down)
      if (deltaY > 10) {
        const container = heroContainerRef.current
        if (!container) return
        const containerHeight = container.offsetHeight - window.innerHeight

        // Zone 1: Welcome -> Profile
        if (currentProgress < 0.10) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          smoothScrollTo(0.26 * containerHeight, 2500)
          setTimeout(() => { isScrolling = false }, 3000)
        }
        // Zone 2: Profile -> About
        else if (currentProgress >= 0.22 && currentProgress < 0.34) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          // Land on About section (now shifted to 0.78 for staggered reveal)
          smoothScrollTo(0.78 * containerHeight, 4500)
          setTimeout(() => { isScrolling = false }, 5000)
        }
        // Zone 3: About -> Full cinematic journey to Tech Stack (ONE auto-scroll)
        else if (currentProgress >= 0.80 && currentProgress < 0.90) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          smoothScrollTo(0.950 * containerHeight, 5500)
          setTimeout(() => { isScrolling = false }, 6000)
        }
        // Zone 4: Tech Stack -> Supernova -> Darkness -> Stars -> Projects
        else if (currentProgress >= 0.946 && currentProgress < 0.960) {
          if (e.cancelable) e.preventDefault()
          isScrolling = true
          smoothScrollTo(0.998 * containerHeight, 9000, 'out')
          setTimeout(() => { isScrolling = false }, 9500)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  // Phase calculations: welcome fades out 0->0.12
  const welcomeOpacity = Math.max(0, 1 - scrollProgress * 8.3)
  const welcomeScale = 1 - scrollProgress * 0.15
  const welcomeBlur = scrollProgress * 15
  
  // Phase 2: Profile — visible between 0.12 and 0.32
  const profileRaw = Math.max(0, Math.min(1, (scrollProgress - 0.12) / 0.14))
  // Slower sequential exit: finishes by 0.44
  const profileFadeOut = Math.max(0, 1 - Math.max(0, (scrollProgress - 0.28) / 0.16))
  const profileOpacity = profileRaw * profileFadeOut
  
  const profileScale = 0.7 + profileRaw * 0.3
  const profileY = (1 - profileRaw) * 60
  // Slower zoom out exit
  const zoomOutProgress = Math.max(0, Math.min(1, (scrollProgress - 0.28) / 0.16))
  const profileZoom = 1 + zoomOutProgress * 0.8
  const profileBlur = zoomOutProgress * 20

  // Animation divisors adjusted to reach 1.0 opacity within the profileRaw range
  const quoteIn = Math.min(1, Math.max(0, (profileRaw - 0.1) / 0.5)) * profileFadeOut
  const nameIn = Math.min(1, Math.max(0, (profileRaw - 0.2) / 0.6)) * profileFadeOut
  const photoIn = Math.min(1, Math.max(0, (profileRaw - 0.3) / 0.7)) * profileFadeOut

  // Blackout overlay between P2 and P3 (Sequential: 0.28 -> 0.44)
  const blackoutOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.28) / 0.16))
  // Blackout fades out as About content finishes its entrance (0.78)
  const blackoutFadeOut = Math.max(0, 1 - Math.max(0, (scrollProgress - 0.70) / 0.08))

  // Phase 3: Staggered Entrance Progressions
  const p3StarsIn = Math.max(0, Math.min(1, (scrollProgress - 0.44) / 0.08))
  const p3GalaxyIn = Math.max(0, Math.min(1, (scrollProgress - 0.54) / 0.12))
  const p3ContentIn = Math.max(0, Math.min(1, (scrollProgress - 0.68) / 0.10))

  // About container opacity
  const aboutOpacity = Math.max(p3StarsIn, p3GalaxyIn)
  // Remains fully visible until 0.94 (no automatic exit)
  const aboutFadeOut = Math.max(0, 1 - Math.max(0, (scrollProgress - 0.94) / 0.04))
  const aboutFinalOpacity = aboutOpacity * aboutFadeOut
  
  const aboutY = (1 - p3ContentIn) * 30
  const aboutScale = 0.94 + p3ContentIn * 0.06

  // ═══════════════════════════════════════════════════════════════
  // STAGE 1: Cards & text slide to sides and fade QUICKLY (0.80 → 0.82)
  // ═══════════════════════════════════════════════════════════════
  const aboutContentFadeOut = Math.max(0, 1 - Math.max(0, (scrollProgress - 0.80) / 0.02))
  const aboutExitSlide = Math.min(1, Math.max(0, (scrollProgress - 0.80) / 0.02))
  const aboutContentOpacity = p3ContentIn * aboutContentFadeOut

  // Staggered entrance based on content reveal
  const p3Label = Math.min(1, Math.max(0, (p3ContentIn - 0.05) / 0.3)) * aboutContentFadeOut
  const p3Heading = Math.min(1, Math.max(0, (p3ContentIn - 0.15) / 0.3)) * aboutContentFadeOut
  const p3Bar = Math.min(1, Math.max(0, (p3ContentIn - 0.2) / 0.3)) * aboutContentFadeOut
  const p3Text = Math.min(1, Math.max(0, (p3ContentIn - 0.25) / 0.4)) * aboutContentFadeOut
  const p3Card1 = Math.min(1, Math.max(0, (p3ContentIn - 0.3) / 0.3)) * aboutContentFadeOut
  const p3Card2 = Math.min(1, Math.max(0, (p3ContentIn - 0.4) / 0.3)) * aboutContentFadeOut
  const p3Card3 = Math.min(1, Math.max(0, (p3ContentIn - 0.5) / 0.3)) * aboutContentFadeOut
  const p3Card4 = Math.min(1, Math.max(0, (p3ContentIn - 0.6) / 0.3)) * aboutContentFadeOut

  // Exit directions: label/heading go UP, text goes LEFT, cards go DOWN
  const labelExitY = aboutExitSlide * -200
  const headingExitY = aboutExitSlide * -250
  const barExitScale = 1 - aboutExitSlide * 0.9
  const textExitX = aboutExitSlide * -900
  const card1ExitY = aboutExitSlide * 700
  const card2ExitY = aboutExitSlide * 800
  const card3ExitY = aboutExitSlide * 900
  const card4ExitY = aboutExitSlide * 1000

  // ═══════════════════════════════════════════════════════════════
  // STAGE 2: Milky Way show-off — ~2 seconds (0.82 → 0.86)
  // Galaxy is fully visible and uncovered, beautiful pause
  // ═══════════════════════════════════════════════════════════════
  // No zoom during show-off — galaxy stays at scale 1.0

  // ═══════════════════════════════════════════════════════════════
  // STAGE 3: Zoom closer quickly but smooth (0.86 → 0.89)
  // ═══════════════════════════════════════════════════════════════
  const galaxyZoomProgress = Math.max(0, Math.min(1, (scrollProgress - 0.86) / 0.03))
  const galaxyZoom = 1 + galaxyZoomProgress * 8

  // ═══════════════════════════════════════════════════════════════
  // STAGE 4: Blur to darkness quickly (0.89 → 0.92)
  // ═══════════════════════════════════════════════════════════════
  const galaxyBlurProgress = Math.max(0, Math.min(1, (scrollProgress - 0.89) / 0.03))
  const galaxyBlur = galaxyBlurProgress * 40

  // Blackout 2 — darkness rises as galaxy blurs away
  const blackout2Opacity = Math.max(0, Math.min(1, (scrollProgress - 0.89) / 0.03))

  // ═══════════════════════════════════════════════════════════════
  // STAGE 5: Stars → Sun → Planets → Orbits → Moons → Title (0.91 → 0.95)
  // ═══════════════════════════════════════════════════════════════
  const techRevealProgress = Math.max(0, Math.min(1, (scrollProgress - 0.91) / 0.04))
  const techOpacity = techRevealProgress
  const techY = (1 - techRevealProgress) * 50
  const techScale = 0.85 + techRevealProgress * 0.15
  
  // Title appears LAST (0.945 → 0.950)
  const techTitleOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.945) / 0.005))
  const techContentFade = techTitleOpacity * Math.max(0, 1 - Math.max(0, (scrollProgress - 0.952) / 0.003))
  
  // ═══════════════════════════════════════════════════════════════
  // CINEMATIC: Tech Stack → Sun Explodes → Dust → Darkness → Stars → Projects
  // Timeline: 0.950 ─────────────────────────────────────── 1.0
  //   0.950-0.980  Sun grows unstable SLOWLY (canvas: core swells, planets consumed)
  //   0.970-0.985  EXPLOSION CSS overlay — dust covers screen
  //   0.980-0.993  Dust fades → total darkness
  //   0.980-0.988  Stars pop up in the void
  //   0.984-0.991  Nebula glow breathes in
  //   0.986-0.993  Title/heading enters slowly
  //   0.990-0.994  Project 1 enters
  //   0.993-0.996  Project 2 enters
  //   0.995-0.998  Project 3 enters
  // ═══════════════════════════════════════════════════════════════

  // 2) Trigger explosion state is handled inside handleScroll to prevent render-phase state updates
  
  // Solar system canvas stays visible through the slow sun growth — fades 0.965→0.970
  const techFinalFade = Math.max(0, 1 - Math.max(0, (scrollProgress - 0.965) / 0.005))
  
  // --- SCROLL-DRIVEN SUPERNOVA EXPLOSION TIMINGS ---
  
  // 1) Dust and Blackout Overlay Opacity
  // Fully pitch black from 0.968 to 0.9745 (Hold 1: exactly 2.00 seconds with NO stars visible)
  // Smoothly fades out from 0.9745 to 0.9795 (1.50 seconds stars fade-in)
  const explosionDustOpacity = scrollProgress < 0.965 ? 0
    : scrollProgress < 0.968 ? (scrollProgress - 0.965) / 0.003
    : scrollProgress < 0.9745 ? 1
    : Math.max(0, 1 - (scrollProgress - 0.9745) / 0.0050);

  // Explosion progress: reaches its full expansion and peak blackout at 0.968
  const ep = Math.max(0, Math.min(1, (scrollProgress - 0.965) / 0.003))

  // Core flash visual progress
  const coreScale = 0.5 + Math.pow(ep, 0.7) * 11.5
  const coreOpacity = ep < 0.1 
    ? (ep / 0.1) 
    : Math.max(0, 1 - Math.pow((ep - 0.1) / 0.9, 1.5))
  const coreBlur = 2 + ep * 23

  // Warm ambient glow visual progress
  const glowScale = 0.3 + Math.pow(ep, 0.8) * 5.7
  const glowOpacity = ep < 0.08 
    ? (ep / 0.08) 
    : Math.max(0, 1 - Math.pow((ep - 0.08) / 0.92, 1.2))

  // Dust cloud visual progress
  const dust1Scale = 0.02 + Math.pow(ep, 0.9) * 0.98
  const dust1Opacity = ep < 0.15 ? (ep / 0.15) * 0.8 : 0.8 + ((ep - 0.15) / 0.85) * 0.2

  const epDust2 = Math.max(0, ep - 0.04) / 0.96
  const dust2Scale = 0.02 + Math.pow(epDust2, 0.95) * 0.98
  const dust2Opacity = Math.max(0, Math.min(1, epDust2 / 0.2)) * 0.9

  const epDust3 = Math.max(0, ep - 0.02) / 0.98
  const dust3Scale = 0.02 + Math.pow(epDust3, 0.9) * 0.98
  const dust3Opacity = Math.max(0, Math.min(1, epDust3 / 0.15)) * 0.85

  // Shockwave visual progress
  const sw1Scale = 0.5 + Math.pow(ep, 0.5) * 17.5
  const sw1Opacity = ep < 0.05 
    ? (ep / 0.05) * 0.9 
    : Math.max(0, 0.9 * (1 - (ep - 0.05) / 0.35))

  const epSw2 = Math.max(0, ep - 0.03) / 0.97
  const sw2Scale = 0.5 + Math.pow(epSw2, 0.5) * 17.5
  const sw2Opacity = epSw2 < 0.05 
    ? (epSw2 / 0.05) * 0.8 
    : Math.max(0, 0.8 * (1 - (epSw2 - 0.05) / 0.35))

  // Darkness aura visual progress (reaches 100% black at 0.968 and holds)
  const darkScale = 0.05 + Math.pow(ep, 1.2) * 0.95
  const darkOpacity = Math.pow(ep, 1.5)

  // 2) Projects Container Reveal (mounts as soon as the blackout completes)
  const projContainerReveal = Math.max(0, Math.min(1, (scrollProgress - 0.968) / 0.006))
  
  // 3) Stars popping up slowly on dark (0.9745 -> 0.9795, duration 1.50 seconds)
  const starsPopProgress = Math.max(0, Math.min(1, (scrollProgress - 0.9745) / 0.0050))
  const nebulaGlow = Math.max(0, Math.min(1, (scrollProgress - 0.9745) / 0.0050))
  const nebulaFade = 1
  
  // 4) Title text appearing slowly after stars hold (Hold 2: 0.9795 -> 0.986 (2.0s starry hold), then title fades in 0.986 -> 0.991)
  const titleProgress = Math.max(0, Math.min(1, (scrollProgress - 0.986) / 0.0050))
  
  // 5) Carousel container fades in after title
  const carouselRevealProgress = Math.max(0, Math.min(1, (scrollProgress - 0.991) / 0.005))

  return (
    <>
      <div className="grid-bg" />

      {/* Navigation */}
      <nav className={`navbar ${navVisible ? 'navbar--visible' : ''}`}>
        <div className="nav-logo">
          MJP<span className="dot">.</span>
        </div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Tech</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-contact-btn">Contact</a>
        </div>
      </nav>

      <main>
        {/* ========== HERO: SCROLL-DRIVEN TRANSFORM ========== */}
        <div className="hero-scroll-container" ref={heroContainerRef}>
          <div className="hero-sticky">
            <Particles />
            <div className="welcome-glow welcome-glow--1" />
            <div className="welcome-glow welcome-glow--2" />
            <div className="welcome-orb" />

            {/* PHASE 1: Welcome Content */}
            <div
              className="welcome-content"
              style={{
                opacity: welcomeOpacity,
                transform: `scale(${welcomeScale})`,
                filter: `blur(${welcomeBlur}px)`,
                pointerEvents: welcomeOpacity < 0.3 ? 'none' : 'auto',
              }}
            >
              <div className="welcome-line welcome-line--1" />
              <div className="welcome-line welcome-line--2" />

              <span className="welcome-greeting">Hello, World_</span>

              <h1 className="welcome-title">
                <span className="welcome-word welcome-word--1">Welcome</span>
                <span className="welcome-word welcome-word--2">to my</span>
                <span className="welcome-word welcome-word--3">
                  <span className="accent-text">Portfolio</span>
                </span>
              </h1>

              <p className="welcome-tagline">
                Developer&ensp;·&ensp;Creator&ensp;·&ensp;Problem Solver
              </p>

              <div className="scroll-hint">
                <span className="scroll-text">Scroll to explore</span>
                <div className="scroll-arrow-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M19 12l-7 7-7-7"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* PHASE 2: Centered photo with name behind - Reordered */}
            <div
              className="profile-content"
              style={{
                opacity: profileOpacity,
                transform: `scale(${profileScale * profileZoom}) translateY(${profileY}px)`,
                filter: `blur(${profileBlur}px)`,
                pointerEvents: profileOpacity < 0.3 ? 'none' : 'auto',
              }}
            >
              {/* Info top */}
              <div className="profile-info-top">
                <blockquote 
                  className="profile-motto"
                  style={{
                    opacity: quoteIn,
                    transform: `translateY(${(1 - quoteIn) * -30}px) scale(${0.9 + quoteIn * 0.1})`,
                  }}
                >
                  <span className="motto-quote">&ldquo;</span>
                  <div className="motto-text-wrapper">
                    <span className="motto-text">
                      Code with purpose. Build with passion.<br />
                      Grow without limits.
                    </span>
                  </div>
                  <span className="motto-quote">&rdquo;</span>
                </blockquote>
              </div>

              {/* Layered center: big name behind, photo in front */}
              <div className="profile-hero-bottom">
                {/* Big outlined name behind the photo */}
                <div 
                  className="name-behind"
                  style={{
                    opacity: nameIn * 0.8,
                    transform: `scale(${0.8 + nameIn * 0.2})`,
                  }}
                >
                  <svg viewBox="0 0 1000 400" className="name-behind-svg">
                    <path id="nameCurve" d="M 50,220 Q 500,150 950,220" fill="none" />
                    <text className="name-behind-text">
                      <textPath xlinkHref="#nameCurve" startOffset="50%" textAnchor="middle">
                        MARK JAMES PISNGOT
                      </textPath>
                    </text>
                  </svg>
                </div>

                {/* Centered photo on top */}
                <div 
                  className="profile-photo-wrap"
                  style={{
                    opacity: photoIn,
                    transform: `scale(${0.9 + photoIn * 0.1}) translateY(${(1 - photoIn) * 40}px)`,
                  }}
                >
                  <div className="profile-aura-smoke profile-aura-smoke--1" />
                  <div className="profile-aura-smoke profile-aura-smoke--2" />
                  <div className="profile-aura-smoke profile-aura-smoke--3" />
                  <div className="profile-photo-glow" />
                  <img src="/profile.png" alt="Mark James Pisngot" className="profile-img" />
                </div>
              </div>
            </div>

            {/* Blackout overlay — blurry gap between Phase 2 and 3 */}
            <div
              className="phase-blackout"
              style={{ 
                opacity: blackoutOpacity * blackoutFadeOut,
                backdropFilter: blackoutOpacity > 0.1 ? `blur(${blackoutOpacity * 15}px)` : 'none',
                WebkitBackdropFilter: blackoutOpacity > 0.1 ? `blur(${blackoutOpacity * 15}px)` : 'none',
              }}
            />

            {/* PHASE 3: About section with staggered galaxy reveal */}
            <div
              id="about"
              className="phase3-reveal"
              style={{
                opacity: aboutFinalOpacity,
                transform: `scale(${aboutScale * galaxyZoom}) translateY(${aboutY}px)`,
                filter: `blur(${galaxyBlur}px)`,
                pointerEvents: aboutContentOpacity > 0.3 ? 'auto' : 'none',
              }}
            >
              {/* Spiral Galaxy background */}
              <canvas 
                className="phase3-starfield" 
                ref={(canvas) => {
                  if (canvas && !canvas.dataset.initialized) {
                    canvas.dataset.initialized = 'true'
                    const ctx = canvas.getContext('2d')
                    const resize = () => {
                      canvas.width = canvas.parentElement.offsetWidth
                      canvas.height = canvas.parentElement.offsetHeight
                    }
                    resize()
                    window.addEventListener('resize', resize)
                    
                    // Background stars (not part of galaxy)
                    const bgStars = []
                    for (let i = 0; i < 200; i++) {
                      bgStars.push({
                        x: Math.random(), y: Math.random(),
                        r: Math.random() * 1.2 + 0.3,
                        twinkleSpeed: Math.random() * 0.015 + 0.003,
                        twinkleOffset: Math.random() * Math.PI * 2,
                        brightness: Math.random() * 0.5 + 0.2,
                      })
                    }
                    
                    // Galaxy arm stars
                    const armStars = []
                    const numArms = 3
                    for (let i = 0; i < 600; i++) {
                      const arm = Math.floor(Math.random() * numArms)
                      const armAngle = (arm / numArms) * Math.PI * 2
                      const dist = Math.random() * 0.45 + 0.02
                      const spiralAngle = armAngle + dist * 4.5
                      const spread = (Math.random() - 0.5) * 0.12 * (dist + 0.1)
                      armStars.push({
                        dist, angle: spiralAngle, spread,
                        r: Math.random() * 1.4 + 0.2,
                        brightness: Math.random() * 0.7 + 0.3,
                        twinkleSpeed: Math.random() * 0.01 + 0.003,
                        twinkleOffset: Math.random() * Math.PI * 2,
                        hue: dist < 0.15 ? 40 + Math.random() * 20 : 
                             dist < 0.3 ? 260 + Math.random() * 40 : 
                             220 + Math.random() * 50,
                        sat: 30 + Math.random() * 40,
                        light: 60 + Math.random() * 30,
                      })
                    }
                    const drawGalaxy = (time) => {
                      const w = canvas.width
                      const h = canvas.height
                      ctx.clearRect(0, 0, w, h)
                      
                      const cx = w * 0.5
                      const cy = h * 0.5
                      const galaxyR = Math.min(w, h) * 0.42
                      const tilt = 0.45
                      const rotation = time * 0.00003
                      
                      // Background stars with twinkling (fades in first)
                      const starsProgress = Math.max(0, Math.min(1, (visualProgressRef.current - 0.44) / 0.08))
                      bgStars.forEach(star => {
                        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7
                        const alpha = star.brightness * twinkle * starsProgress
                        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
                        ctx.beginPath()
                        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2)
                        ctx.fill()
                      })

                      // Galaxy arm stars and nebula (fades in second)
                      const galaxyProgress = Math.max(0, Math.min(1, (visualProgressRef.current - 0.54) / 0.12))
                      
                      // Outer glow haze
                      const outerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, galaxyR * 1.2)
                      outerGlow.addColorStop(0, `rgba(140, 90, 230, ${0.06 * galaxyProgress})`)
                      outerGlow.addColorStop(0.4, `rgba(100, 80, 200, ${0.03 * galaxyProgress})`)
                      outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
                      ctx.fillStyle = outerGlow
                      ctx.fillRect(0, 0, w, h)

                      // Draw spiral arm nebula glow
                      for (let a = 0; a < numArms; a++) {
                        const baseAngle = (a / numArms) * Math.PI * 2
                        for (let d = 0; d < 0.5; d += 0.015) {
                          const angle = baseAngle + d * 4.5 + rotation
                          const px = cx + Math.cos(angle) * d * galaxyR * 2
                          const py = cy + Math.sin(angle) * d * galaxyR * 2 * tilt
                          const size = (0.5 - d) * galaxyR * 0.35
                          const alpha = (0.5 - d) * 0.06 * galaxyProgress
                          
                          const hue = d < 0.15 ? '300, 60%' : d < 0.3 ? '260, 50%' : '220, 45%'
                          const grd = ctx.createRadialGradient(px, py, 0, px, py, size)
                          grd.addColorStop(0, `hsla(${hue}, 70%, ${alpha * 2})`)
                          grd.addColorStop(1, 'rgba(0,0,0,0)')
                          ctx.fillStyle = grd
                          ctx.fillRect(px - size, py - size, size * 2, size * 2)
                        }
                      }

                      // Bright galaxy core
                      const coreG = ctx.createRadialGradient(cx, cy, 0, cx, cy, galaxyR * 0.18)
                      coreG.addColorStop(0, `rgba(255, 240, 230, ${0.25 * galaxyProgress})`)
                      coreG.addColorStop(0.3, `rgba(220, 180, 255, ${0.12 * galaxyProgress})`)
                      coreG.addColorStop(0.6, `rgba(160, 100, 240, ${0.05 * galaxyProgress})`)
                      coreG.addColorStop(1, 'rgba(0, 0, 0, 0)')
                      ctx.fillStyle = coreG
                      ctx.beginPath()
                      ctx.ellipse(cx, cy, galaxyR * 0.18, galaxyR * 0.18 * tilt, 0, 0, Math.PI * 2)
                      ctx.fill()
                      
                      // Draw arm stars
                      armStars.forEach(star => {
                        const angle = star.angle + rotation
                        const sx = cx + (Math.cos(angle) * star.dist + star.spread) * galaxyR * 2
                        const sy = cy + (Math.sin(angle) * star.dist * tilt + star.spread * tilt) * galaxyR * 2
                        
                        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) return
                        
                        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7
                        const alpha = star.brightness * twinkle * galaxyProgress
                        
                        ctx.fillStyle = `hsla(${star.hue}, ${star.sat}%, ${star.light}%, ${alpha})`
                        ctx.beginPath()
                        ctx.arc(sx, sy, star.r, 0, Math.PI * 2)
                        ctx.fill()
                        
                        if (star.r > 1 && star.brightness > 0.6) {
                          ctx.fillStyle = `hsla(${star.hue}, ${star.sat}%, 80%, ${alpha * 0.1})`
                          ctx.beginPath()
                          ctx.arc(sx, sy, star.r * 3.5, 0, Math.PI * 2)
                          ctx.fill()
                        }
                      })
                      
                      requestAnimationFrame(drawGalaxy)
                    }
                    requestAnimationFrame(drawGalaxy)
                  }
                }}
              />
              
              {/* Keep accent sweep lines */}
              <div className="phase3-accent-line phase3-accent-line--1" />
              <div className="phase3-accent-line phase3-accent-line--2" />

              <span 
                className="section-label phase3-label"
                style={{
                  opacity: p3Label,
                  transform: `translateY(${(1 - p3Label) * -20 + labelExitY}px)`,
                }}
              >About Me</span>
              <h2 
                className="phase3-heading"
                style={{
                  opacity: p3Heading,
                  transform: `translateY(${(1 - p3Heading) * 25 + headingExitY}px) scale(${0.95 + p3Heading * 0.05})`,
                }}
              >Passionate About <span className="accent-text">Technology</span></h2>
              <div 
                className="phase3-heading-bar" 
                style={{
                  opacity: p3Bar,
                  transform: `scaleX(${p3Bar * barExitScale})`,
                }}
              />

              <div className="phase3-about-grid">
                <div 
                  className="phase3-about-text"
                  style={{
                    opacity: p3Text,
                    transform: `translateX(${(1 - p3Text) * -30 + textExitX}px)`,
                  }}
                >
                  {/* Corner bracket decorations */}
                  <div className="phase3-corner phase3-corner--tl" />
                  <div className="phase3-corner phase3-corner--br" />
                  <p>
                    I'm an IT Developer with a passion for creating efficient, user-friendly digital
                    solutions. From full-stack web development to system administration, I bring a
                    versatile skill set to every project I undertake.
                  </p>
                  <p>
                    I thrive on turning complex business requirements into clean, maintainable code.
                    Whether it's building enterprise applications with Laravel and React, or optimizing
                    server infrastructure, I approach every challenge with attention to detail.
                  </p>
                </div>
                <div className="phase3-highlights">
                  <div 
                    className="phase3-highlight-card"
                    style={{
                      opacity: p3Card1,
                      transform: `translateY(${(1 - p3Card1) * 30 + card1ExitY}px) scale(${0.9 + p3Card1 * 0.1})`,
                    }}
                  >
                    <div className="phase3-card-glow" />
                    <div className="phase3-card-border-shine" />
                    <div className="phase3-card-number">01</div>
                    <div className="highlight-icon">🚀</div>
                    <div className="highlight-title">Full-Stack Dev</div>
                    <div className="highlight-desc">End-to-end web applications</div>
                  </div>
                  <div 
                    className="phase3-highlight-card"
                    style={{
                      opacity: p3Card2,
                      transform: `translateY(${(1 - p3Card2) * 30 + card2ExitY}px) scale(${0.9 + p3Card2 * 0.1})`,
                    }}
                  >
                    <div className="phase3-card-glow" />
                    <div className="phase3-card-border-shine" />
                    <div className="phase3-card-number">02</div>
                    <div className="highlight-icon">🛡️</div>
                    <div className="highlight-title">System Admin</div>
                    <div className="highlight-desc">Server & infrastructure</div>
                  </div>
                  <div 
                    className="phase3-highlight-card"
                    style={{
                      opacity: p3Card3,
                      transform: `translateY(${(1 - p3Card3) * 30 + card3ExitY}px) scale(${0.9 + p3Card3 * 0.1})`,
                    }}
                  >
                    <div className="phase3-card-glow" />
                    <div className="phase3-card-border-shine" />
                    <div className="phase3-card-number">03</div>
                    <div className="highlight-icon">📊</div>
                    <div className="highlight-title">Data Solutions</div>
                    <div className="highlight-desc">Database design & APIs</div>
                  </div>
                  <div 
                    className="phase3-highlight-card"
                    style={{
                      opacity: p3Card4,
                      transform: `translateY(${(1 - p3Card4) * 30 + card4ExitY}px) scale(${0.9 + p3Card4 * 0.1})`,
                    }}
                  >
                    <div className="phase3-card-glow" />
                    <div className="phase3-card-border-shine" />
                    <div className="phase3-card-number">04</div>
                    <div className="highlight-icon">🎯</div>
                    <div className="highlight-title">Problem Solver</div>
                    <div className="highlight-desc">Clean, scalable code</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Blackout 2 — galaxy to tech stack */}
            <div
              className="phase-blackout phase-blackout-2"
              style={{ opacity: blackout2Opacity }}
            />

            {/* PHASE 4: Tech Stack — Solar System */}
            <div
              id="skills"
              className="phase4-reveal"
              style={{
                opacity: techOpacity * techFinalFade,
                transform: `scale(${techScale}) translateY(${techY}px)`,
                pointerEvents: techOpacity < 0.3 ? 'none' : 'auto',
              }}
            >
              <div className="phase4-stars" />
              <div 
                className="phase4-title-overlay"
                style={{ opacity: techContentFade }}
              >
                <span className="section-label phase3-label">Tech Stack</span>
                <h2 className="phase3-heading">Tools & <span className="accent-text">Technologies</span></h2>
                <div className="phase3-heading-bar" />
              </div>
              <canvas
                className="phase4-solar-canvas"
                ref={(canvas) => {
                  if (canvas && !canvas.dataset.initialized) {
                    canvas.dataset.initialized = 'true'
                    const ctx = canvas.getContext('2d')
                    const dpr = window.devicePixelRatio || 1

                    const resize = () => {
                      const rect = canvas.parentElement.getBoundingClientRect()
                      canvas.width = rect.width * dpr
                      canvas.height = rect.height * dpr
                      canvas.style.width = rect.width + 'px'
                      canvas.style.height = rect.height + 'px'
                      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
                    }
                    resize()
                    window.addEventListener('resize', resize)

                    const planets = [
                      { label: '⚡ Frontend', color: '#fbbf24', orbitR: 0.16, speed: 0.0012, angle: 0,
                        moons: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Vite', 'Next.js'] },
                      { label: '🔧 Backend', color: '#34d399', orbitR: 0.34, speed: 0.0008, angle: Math.PI * 0.5,
                        moons: ['Node.js', 'PHP', 'Laravel', 'Express', 'REST APIs', 'MySQL', 'PostgreSQL'] },
                      { label: '☁️ DevOps', color: '#60a5fa', orbitR: 0.56, speed: 0.0005, angle: Math.PI,
                        moons: ['Git', 'Docker', 'Linux', 'Nginx', 'CI/CD', 'AWS', 'Vercel'] },
                      { label: '🛠️ Tools', color: '#c084fc', orbitR: 0.78, speed: 0.0003, angle: Math.PI * 1.5,
                        moons: ['VS Code', 'Figma', 'Postman', 'Jira', 'GitHub', 'npm'] },
                    ]

                    const draw = (time) => {
                      const w = canvas.width / dpr
                      const h = canvas.height / dpr
                      ctx.clearRect(0, 0, w, h)

                      const cx = w * 0.65
                      const cy = h / 2
                      const baseR = Math.min(w, h) * 0.8

                      // Read scroll progress for staggered entrance
                      const sp = visualProgressRef.current

                      // ── STAGGERED ENTRANCE ALPHAS (compressed: 0.91 → 0.95) ──
                      // 1) Stars background: 0.910 → 0.918
                      const starsAlpha = Math.max(0, Math.min(1, (sp - 0.910) / 0.008))
                      // 2) Sun/Core: 0.916 → 0.926
                      const sunAlpha = Math.max(0, Math.min(1, (sp - 0.916) / 0.010))
                      
                      // 3) Planets (STAGGERED): 0.924 → 0.942
                      const p1Alpha = Math.max(0, Math.min(1, (sp - 0.924) / 0.006))
                      const p2Alpha = Math.max(0, Math.min(1, (sp - 0.928) / 0.006))
                      const p3Alpha = Math.max(0, Math.min(1, (sp - 0.932) / 0.006))
                      const p4Alpha = Math.max(0, Math.min(1, (sp - 0.936) / 0.006))
                      
                      // 4) Orbit rings: 0.940 → 0.944
                      const orbitsAlpha = Math.max(0, Math.min(1, (sp - 0.940) / 0.004))
                      // 5) Moons/tech labels: 0.943 → 0.947
                      const moonsAlpha = Math.max(0, Math.min(1, (sp - 0.943) / 0.004))

                      // Core growth — sun grows unstable SLOWLY before explosion (0.950 → 0.980)
                      const growAmount = Math.max(0, Math.min(1, (sp - 0.950) / 0.030))
                      // Planets stay visible longer — fade only at the very end
                      const overallFade = Math.max(0, 1 - Math.max(0, (growAmount - 0.8) / 0.2))

                      // ── 1) BACKGROUND STARS ──
                      if (starsAlpha > 0) {
                        // Draw subtle star dots in the background
                        ctx.globalAlpha = starsAlpha * overallFade
                        for (let i = 0; i < 80; i++) {
                          const sx = ((i * 137.508) % w)
                          const sy = ((i * 97.123 + i * i * 0.7) % h)
                          const sr = 0.5 + (i % 5) * 0.3
                          const twinkle = Math.sin(time * 0.003 + i * 1.7) * 0.3 + 0.7
                          ctx.fillStyle = `rgba(200, 200, 255, ${twinkle * 0.6})`
                          ctx.beginPath()
                          ctx.arc(sx, sy, sr, 0, Math.PI * 2)
                          ctx.fill()
                        }
                        ctx.globalAlpha = 1
                      }

                      // ── 4) ORBIT RINGS (drawn before planets so planets sit on top) ──
                      if (orbitsAlpha > 0 && overallFade > 0) {
                        planets.forEach(p => {
                          const r = baseR * p.orbitR
                          ctx.beginPath()
                          ctx.ellipse(cx, cy, r, r * 0.55, 0, 0, Math.PI * 2)
                          ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * orbitsAlpha * overallFade})`
                          ctx.lineWidth = 1.5
                          ctx.setLineDash([4, 6])
                          ctx.stroke()
                          ctx.setLineDash([])
                        })
                      }

                      // ── 2) SUN / CORE — grows unstable, swells, shifts angry orange-red ──
                      const coreRadius = 65 + growAmount * growAmount * Math.max(w, h) * 0.6
                      const coreIntensity = 0.95 + growAmount * 0.05
                      // Violent pulsing that intensifies with growth
                      const pulseSpeed = 0.003 + growAmount * 0.015
                      const pulseAmp = 0.01 + growAmount * 0.06
                      const corePulse = 1 + Math.sin(time * pulseSpeed) * pulseAmp
                      // Flicker — gentle at first, builds up slowly
                      const flicker = growAmount > 0.4 ? Math.sin(time * 0.015 + Math.sin(time * 0.005) * 4) * growAmount * 0.02 : 0

                      if (sunAlpha > 0) {
                        ctx.globalAlpha = sunAlpha
                        const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius * (corePulse + flicker))
                        // Shift from purple-white to angry orange-red-white as growAmount increases
                        const r1 = Math.round(220 + growAmount * 35)
                        const g1 = Math.round(180 - growAmount * 100)
                        const b1 = Math.round(255 - growAmount * 200)
                        const r2 = Math.round(168 + growAmount * 87)
                        const g2 = Math.round(85 + growAmount * 50)
                        const b2 = Math.round(247 - growAmount * 180)
                        coreGrad.addColorStop(0, `rgba(255, 255, 255, ${coreIntensity})`)
                        coreGrad.addColorStop(0.12, `rgba(${r1}, ${g1}, ${b1}, ${0.8 + growAmount * 0.2})`)
                        coreGrad.addColorStop(0.3, `rgba(${r2}, ${g2}, ${b2}, ${0.4 + growAmount * 0.4})`)
                        coreGrad.addColorStop(0.55, `rgba(255, ${Math.round(120 - growAmount * 60)}, ${Math.round(50 - growAmount * 30)}, ${0.1 + growAmount * 0.3})`)
                        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
                        ctx.fillStyle = coreGrad
                        ctx.beginPath()
                        ctx.arc(cx, cy, coreRadius * (corePulse + flicker), 0, Math.PI * 2)
                        ctx.fill()

                        // Core label — fades out as instability grows
                        if (growAmount < 0.4) {
                          const labelAlpha = 0.9 * (1 - growAmount / 0.4)
                          ctx.fillStyle = `rgba(255, 255, 255, ${labelAlpha})`
                          ctx.font = '800 14px Inter, sans-serif'
                          ctx.textAlign = 'center'
                          ctx.textBaseline = 'middle'
                          ctx.fillText('TOOLS &', cx, cy - 8)
                          ctx.fillText('TECHNOLOGIES', cx, cy + 10)
                        }
                        ctx.globalAlpha = 1
                      }

                      // Energy tendrils — become violent plasma jets during growth
                      if (growAmount > 0.2 && sunAlpha > 0) {
                        const tendrilCount = 10 + Math.floor(growAmount * 6)
                        const tendrilAlpha = Math.min(1, (growAmount - 0.15) / 0.5)
                        for (let i = 0; i < tendrilCount; i++) {
                          const angle = (i / tendrilCount) * Math.PI * 2 + time * (0.001 + growAmount * 0.003)
                          const len = coreRadius * (0.4 + growAmount * 0.8) * tendrilAlpha
                          const wobble = Math.sin(time * 0.01 + i * 2.3) * growAmount * 15
                          const tx = cx + Math.cos(angle) * len + wobble
                          const ty = cy + Math.sin(angle) * len + wobble
                          const tGrad = ctx.createLinearGradient(cx, cy, tx, ty)
                          // Tendrils shift from purple to orange-red
                          const tr = Math.round(200 + growAmount * 55)
                          const tg = Math.round(160 - growAmount * 80)
                          const tb = Math.round(255 - growAmount * 200)
                          tGrad.addColorStop(0, `rgba(${tr}, ${tg}, ${tb}, ${0.5 * tendrilAlpha})`)
                          tGrad.addColorStop(0.5, `rgba(255, ${Math.round(150 - growAmount * 100)}, ${Math.round(50)}, ${0.2 * tendrilAlpha})`)
                          tGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
                          ctx.strokeStyle = tGrad
                          ctx.lineWidth = 2 + growAmount * 5
                          ctx.beginPath()
                          ctx.moveTo(cx, cy)
                          ctx.quadraticCurveTo(
                            cx + Math.cos(angle + 0.3) * len * 0.5 + wobble * 2,
                            cy + Math.sin(angle + 0.3) * len * 0.5 + wobble * 2,
                            tx, ty
                          )
                          ctx.stroke()
                        }
                      }

                      // ── 3) PLANETS being consumed by the sun ──
                      const planetAlphas = [p1Alpha, p2Alpha, p3Alpha, p4Alpha]
                      
                      if (p1Alpha > 0 && overallFade > 0) {
                        planets.forEach((planet, index) => {
                          const planetAlpha = planetAlphas[index]
                          if (planetAlpha <= 0) return

                          // Planets accelerate inward — inner planets get sucked first
                          const orbitR = baseR * planet.orbitR
                          // Speed increases dramatically during collapse
                          const speedMultiplier = 1 + growAmount * (15 + index * 5)
                          planet.angle += planet.speed * speedMultiplier
                          
                          // Suck factor — planets spiral in to the core
                          // Inner planets (small orbitR) collapse faster
                          const collapseDelay = index * 0.12 // stagger: inner planets collapse first
                          const adjustedGrow = Math.max(0, Math.min(1, (growAmount - collapseDelay) / (1 - collapseDelay)))
                          const suckFactor = Math.max(0, 1 - adjustedGrow * 1.0) // goes all the way to 0
                          
                          const px = cx + Math.cos(planet.angle) * orbitR * suckFactor
                          const py = cy + Math.sin(planet.angle) * orbitR * 0.55 * suckFactor
                          
                          // Planet shrinks as it approaches the sun
                          const planetRadius = 18 * Math.max(0.1, suckFactor)
                          const glowRadius = 40 * Math.max(0.15, suckFactor)
                          
                          // Distance from center — used for heating effect
                          const distToCenter = Math.sqrt((px - cx) ** 2 + (py - cy) ** 2)
                          const maxDist = orbitR
                          const heatFactor = Math.max(0, 1 - distToCenter / maxDist) * growAmount
                          
                          // Planet opacity — visible until fully consumed
                          const planetVis = suckFactor > 0.05 ? planetAlpha * overallFade : 0
                          if (planetVis <= 0) return

                          // ── Comet trail: streak behind planet as it spirals in ──
                          if (growAmount > 0.15 && suckFactor > 0.05) {
                            const trailLength = 6 + growAmount * 10
                            for (let t = 1; t <= trailLength; t++) {
                              const trailAngle = planet.angle - (planet.speed * speedMultiplier * t * 0.5)
                              const trailSuck = Math.max(0, suckFactor + t * 0.008)
                              const trailX = cx + Math.cos(trailAngle) * orbitR * trailSuck
                              const trailY = cy + Math.sin(trailAngle) * orbitR * 0.55 * trailSuck
                              const trailAlpha = (1 - t / trailLength) * 0.4 * growAmount * planetVis
                              const trailR = planetRadius * (1 - t / trailLength) * 0.6
                              if (trailR < 0.5) continue
                              ctx.globalAlpha = trailAlpha
                              ctx.fillStyle = `rgba(255, ${Math.round(180 - heatFactor * 120)}, ${Math.round(80 - heatFactor * 60)}, 1)`
                              ctx.beginPath()
                              ctx.arc(trailX, trailY, trailR, 0, Math.PI * 2)
                              ctx.fill()
                            }
                          }

                          // ── Planet glow — shifts from original color to hot orange-white ──
                          ctx.globalAlpha = planetVis
                          const glowR = Math.round(parseInt(planet.color.slice(1,3), 16) * (1 - heatFactor) + 255 * heatFactor)
                          const glowG = Math.round(parseInt(planet.color.slice(3,5), 16) * (1 - heatFactor) + 160 * heatFactor)
                          const glowB = Math.round(parseInt(planet.color.slice(5,7), 16) * (1 - heatFactor) + 60 * heatFactor)
                          const hotColor = `rgb(${glowR}, ${glowG}, ${glowB})`
                          const glow = ctx.createRadialGradient(px, py, 0, px, py, glowRadius)
                          glow.addColorStop(0, `rgba(${glowR}, ${glowG}, ${glowB}, ${0.9 * planetVis})`)
                          glow.addColorStop(0.35, `rgba(${glowR}, ${glowG}, ${glowB}, ${0.3 * planetVis})`)
                          glow.addColorStop(1, 'rgba(0,0,0,0)')
                          ctx.fillStyle = glow
                          ctx.beginPath()
                          ctx.arc(px, py, glowRadius, 0, Math.PI * 2)
                          ctx.fill()

                          // ── Planet body — heats up from original color to white-hot ──
                          ctx.fillStyle = hotColor
                          ctx.beginPath()
                          ctx.arc(px, py, planetRadius, 0, Math.PI * 2)
                          ctx.fill()
                          
                          // Extra hot corona when close to sun
                          if (heatFactor > 0.3) {
                            ctx.globalAlpha = (heatFactor - 0.3) * 0.6 * planetVis
                            const corona = ctx.createRadialGradient(px, py, planetRadius * 0.8, px, py, planetRadius * 2.5)
                            corona.addColorStop(0, 'rgba(255, 200, 100, 0.6)')
                            corona.addColorStop(0.5, 'rgba(255, 120, 40, 0.2)')
                            corona.addColorStop(1, 'rgba(0,0,0,0)')
                            ctx.fillStyle = corona
                            ctx.beginPath()
                            ctx.arc(px, py, planetRadius * 2.5, 0, Math.PI * 2)
                            ctx.fill()
                          }

                          // Planet label — fades out as planet heats up
                          if (growAmount < 0.5) {
                            const labelFade = 1 - growAmount / 0.5
                            ctx.globalAlpha = planetVis * labelFade
                            ctx.fillStyle = 'rgba(255,255,255,0.95)'
                            ctx.font = '700 15px Inter, sans-serif'
                            ctx.textAlign = 'center'
                            ctx.fillText(planet.label, px, py - 28)
                          }
                          ctx.globalAlpha = 1

                          // ── MOONS — disintegrate first, get ripped away ──
                          if (moonsAlpha > 0 && growAmount < 0.6) {
                            const moonFade = Math.max(0, 1 - growAmount / 0.6)
                            ctx.globalAlpha = moonsAlpha * overallFade * moonFade
                            const moonOrbitR = (38 + planet.moons.length * 3) * Math.max(0.2, suckFactor)
                            planet.moons.forEach((moon, mi) => {
                              // Moons fly away chaotically during collapse
                              const moonSpeed = 0.0005 * (planet.speed * 3000) * (1 + growAmount * 10)
                              const moonAngle = time * moonSpeed + (mi / planet.moons.length) * Math.PI * 2
                              const moonScatter = growAmount > 0.3 ? (growAmount - 0.3) * 80 * Math.sin(mi * 7.7 + time * 0.005) : 0
                              const mx = px + Math.cos(moonAngle) * moonOrbitR + moonScatter
                              const my = py + Math.sin(moonAngle) * moonOrbitR * 0.45 + moonScatter * 0.5

                              const moonR = 5 * Math.max(0.3, 1 - growAmount * 1.5)
                              ctx.fillStyle = `rgba(${glowR}, ${glowG}, ${glowB}, ${0.8 * moonFade})`
                              ctx.beginPath()
                              ctx.arc(mx, my, moonR, 0, Math.PI * 2)
                              ctx.fill()

                              if (growAmount < 0.4) {
                                ctx.fillStyle = `rgba(255,255,255,${0.85 * moonFade})`
                                ctx.font = '600 11px Inter, sans-serif'
                                ctx.textAlign = 'center'
                                ctx.fillText(moon, mx, my - 10)
                              }
                            })
                            ctx.globalAlpha = 1
                          }
                        })
                      }

                      requestAnimationFrame(draw)
                    }
                    requestAnimationFrame(draw)
                  }
                }}
              />
            </div>

            {/* SUPERNOVA EXPLOSION — Massive dust covers screen */}
            {scrollProgress >= 0.965 && scrollProgress < 0.998 && (
              <div
                className="explosion-overlay"
                style={{
                  opacity: explosionDustOpacity,
                  pointerEvents: 'none',
                }}
              >
                {/* Blinding core flash */}
                <div
                  className="sn-core-flash"
                  style={{
                    transform: `translate(-50%, -50%) scale(${coreScale})`,
                    opacity: coreOpacity,
                    filter: `blur(${coreBlur}px)`,
                  }}
                />
                {/* Warm ambient glow behind the core */}
                <div
                  className="sn-warm-glow"
                  style={{
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    opacity: glowOpacity,
                  }}
                />
                {/* Massive dust cloud that covers entire screen */}
                <div
                  className="sn-dust-cloud"
                  style={{
                    transform: `translate(-50%, -50%) scale(${dust1Scale})`,
                    opacity: dust1Opacity,
                  }}
                />
                <div
                  className="sn-dust-cloud sn-dust-cloud--2"
                  style={{
                    transform: `translate(-50%, -50%) scale(${dust2Scale})`,
                    opacity: dust2Opacity,
                  }}
                />
                <div
                  className="sn-dust-cloud sn-dust-cloud--3"
                  style={{
                    transform: `translate(-50%, -50%) scale(${dust3Scale})`,
                    opacity: dust3Opacity,
                  }}
                />
                {/* Shockwave rings */}
                <div
                  className="sn-shockwave sn-shockwave--1"
                  style={{
                    transform: `translate(-50%, -50%) scale(${sw1Scale})`,
                    opacity: sw1Opacity,
                  }}
                />
                <div
                  className="sn-shockwave sn-shockwave--2"
                  style={{
                    transform: `translate(-50%, -50%) scale(${sw2Scale})`,
                    opacity: sw2Opacity,
                  }}
                />
                {/* Debris particles */}
                {Array.from({ length: 18 }).map((_, i) => {
                  const distVal = 30 + (i % 5) * 10; // vmin
                  const currentDist = Math.pow(ep, 0.4) * distVal;
                  const size = 2 + (i % 4) * 2;
                  const color = ['#c084fc', '#fbbf24', '#60a5fa', '#f472b6', '#34d399', '#a78bfa'][i % 6];
                  const scale = 1.5 * Math.max(0, 1 - ep);
                  const opacity = ep < 0.05 ? (ep / 0.05) : Math.max(0, 1 - (ep - 0.05) / 0.95);
                  return (
                    <div
                      key={i}
                      className="sn-debris"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${(i / 18) * 360}deg) translateX(${currentDist}vmin) scale(${scale})`,
                        opacity: opacity,
                        width: `${size}px`,
                        height: `${size}px`,
                        backgroundColor: color,
                        boxShadow: `0 0 6px ${color}`,
                      }}
                    />
                  );
                })}
                {/* Darkness aura — fills screen to black */}
                <div
                  className="sn-darkness"
                  style={{
                    transform: `translate(-50%, -50%) scale(${darkScale})`,
                    opacity: darkOpacity,
                  }}
                />
              </div>
            )}

            {/* Phase 5: Featured Projects — emerging from the supernova darkness */}
            <div
              id="projects"
              className="phase5-reveal phase5-projects"
              style={{
                opacity: projContainerReveal,
                pointerEvents: projContainerReveal < 0.3 ? 'none' : 'auto',
              }}
            >
              {/* Lingering nebula glow behind projects */}
              <div 
                className="supernova-nebula"
                style={{ 
                  opacity: nebulaGlow * nebulaFade,
                }}
              />
              {/* Stars pop up in the void — first sign of life after the transition */}
              <div 
                className="supernova-particles"
                style={{ opacity: starsPopProgress }}
              >
                {staticSupernovaStars.map((p, i) => (
                  <span
                    key={i}
                    className="supernova-star"
                    style={{
                      '--x': p.x,
                      '--y': p.y,
                      '--size': p.size,
                      '--dur': p.dur,
                      '--delay': p.delay,
                    }}
                  />
                ))}
              </div>

              <div className="phase5-content">
                {/* Title enters slowly from the darkness */}
                <span 
                  className="section-label phase3-label"
                  style={{
                    opacity: titleProgress,
                    transform: `translateY(${(1 - titleProgress) * -30}px)`,
                  }}
                >Portfolio</span>
                <h2 
                  className="phase3-heading"
                  style={{
                    opacity: titleProgress,
                    transform: `translateY(${(1 - titleProgress) * 35}px) scale(${0.92 + titleProgress * 0.08})`,
                  }}
                >Featured <span className="accent-text">Projects</span></h2>
                <div 
                  className="phase3-heading-bar" 
                  style={{ 
                    opacity: titleProgress,
                    transform: `scaleX(${titleProgress})`,
                  }}
                />

                 {/* ── 3D Vertical Category Deck ── */}
                <div 
                  className={`category-deck-wrapper ${isCategoryRevealed ? 'category-deck-wrapper--hidden' : 'category-deck-wrapper--visible'}`}
                  style={{
                    opacity: carouselRevealProgress,
                    transform: `translateY(${(1 - carouselRevealProgress) * 20}px)`,
                  }}
                >
                  <p className="category-deck-instructions">
                    Click to select
                  </p>
                  
                  <div className="category-deck" onWheel={handleDeckWheel}>
                    {categoryKeys.map((cat, idx) => {
                      const details = categoryData[cat]
                      const isActive = activeCategory === cat
                      const activeIdx = categoryKeys.indexOf(activeCategory)
                      const offset = idx - activeIdx
                      const absOffset = Math.abs(offset)
                      
                      // Calculate 3D transforms for vertical stack
                      const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
                      const translateY = offset * (isMobile ? -100 : -140); // Stack upwards
                      const translateZ = -absOffset * 80
                      const rotateX = offset * 12
                      const scale = 1 - absOffset * 0.1
                      const zIndex = 20 - absOffset
                      
                      return (
                        <div
                          key={cat}
                          className={`category-card ${isActive ? 'category-card--active' : ''}`}
                          style={{
                            transform: `translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                            zIndex,
                            opacity: 1 - absOffset * 0.25,
                          }}
                          onClick={() => {
                            if (isActive) {
                              setIsCategoryRevealed(true)
                            } else {
                              handleCategoryChange(cat)
                            }
                          }}
                        >
                        <div className="category-card-inner">
                            <span className="category-card-label" style={{ color: details.color }}>
                              {details.title}
                            </span>
                            
                            {isActive && (
                              <div className="category-card-arrow" style={{ color: details.color }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                              </div>
                            )}
                            
                            <div className="category-card-border-glow" style={{ boxShadow: `0 0 40px ${details.color}30` }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* ── Back to Categories Button ── */}
                {isCategoryRevealed && (
                  <button 
                    className="back-to-categories-btn"
                    onClick={() => {
                      setIsCategoryRevealed(false)
                      setSelectedProject(null)
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    Back to Categories
                  </button>
                )}

                {/* ── 3D Carousel (Revealed on click) ── */}
                <div
                  className={`carousel-section ${isCategoryRevealed ? 'carousel-section--revealed' : 'carousel-section--hidden'}`}
                  style={{
                    opacity: carouselRevealProgress,
                    transform: `translateY(${(1 - carouselRevealProgress) * 40}px)`,
                  }}
                >
                  <div className="carousel-viewport">
                    <button className="carousel-nav carousel-nav--left" onClick={() => handleCarouselNav('left')} aria-label="Previous project">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>

                    <div className="carousel-track">
                      {currentProjects.map((p, idx) => {
                        const offset = idx - carouselIndex
                        const absOffset = Math.abs(offset)
                        const isActive = offset === 0
                        const rotateY = offset * -25
                        const translateX = offset * 220
                        const translateZ = -absOffset * 100
                        const scale = isActive ? 1 : Math.max(0.7, 1 - absOffset * 0.15)
                        const cardOpacity = absOffset > 2 ? 0 : Math.max(0.35, 1 - absOffset * 0.3)
                        const zIndex = 10 - absOffset
                        return (
                          <div
                            key={`${activeCategory}-${p.title}`}
                            className={`carousel-card ${isActive ? 'carousel-card--active' : ''} ${selectedProject?.title === p.title ? 'carousel-card--selected' : ''}`}
                            style={{
                              transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                              opacity: cardOpacity,
                              zIndex,
                            }}
                            onClick={() => handleCardClick(p, idx)}
                          >
                            <div className="carousel-card-inner">
                              <div className="carousel-card-img-container">
                                <img src={p.image} alt={p.title} className="carousel-card-screenshot" />
                                <div className="carousel-card-overlay-gradient" style={{ background: `linear-gradient(to top, rgba(14, 14, 20, 0.95) 15%, rgba(14, 14, 20, 0.4) 60%, transparent 100%)` }} />
                              </div>
                              <div className="carousel-card-text-content">
                                <h3 className="carousel-card-title">{p.title}</h3>
                                <div className="carousel-card-tags">
                                  {p.tags.slice(0, 2).map(t => <span key={t} className="carousel-card-tag" style={{ borderColor: `${p.color}44`, color: p.color }}>{t}</span>)}
                                </div>
                              </div>
                              <div className="carousel-card-glow" style={{ background: `radial-gradient(circle, ${p.color}25 0%, transparent 70%)` }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    <button className="carousel-nav carousel-nav--right" onClick={() => handleCarouselNav('right')} aria-label="Next project">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                    </button>
                  </div>

                  {/* Carousel dots */}
                  <div className="carousel-dots">
                    {currentProjects.map((_, idx) => (
                      <button
                        key={idx}
                        className={`carousel-dot ${idx === carouselIndex ? 'carousel-dot--active' : ''}`}
                        onClick={() => { setCarouselIndex(idx); setSelectedProject(null) }}
                        aria-label={`Go to project ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* ── Project Preview Panel ── */}
                <div className={`project-preview ${selectedProject && isCategoryRevealed ? 'project-preview--visible' : ''}`}>
                  {selectedProject && (
                    <>
                      <div className="preview-visual">
                        <div className="preview-image-frame" style={{ borderColor: `${selectedProject.color}44` }}>
                          <img src={selectedProject.image} alt={selectedProject.title} className="preview-screenshot-img" />
                          <div className="preview-image-glow" style={{ boxShadow: `0 0 50px ${selectedProject.color}35` }} />
                        </div>
                      </div>
                      <div className="preview-info">
                        <span className="preview-category" style={{ color: selectedProject.color }}>{activeCategory}</span>
                        <h3 className="preview-title">{selectedProject.title}</h3>
                        <p className="preview-desc">{selectedProject.desc}</p>
                        <div className="preview-tags">
                          {selectedProject.tags.map(t => (
                            <span key={t} className="preview-tag" style={{ borderColor: `${selectedProject.color}44`, color: selectedProject.color }}>{t}</span>
                          ))}
                        </div>
                        <div className="preview-links">
                          <a href="#" className="preview-link preview-link--primary" style={{ background: selectedProject.color }}>View Live →</a>
                          <a href="#" className="preview-link">Source Code ↗</a>
                        </div>
                      </div>
                      <button className="preview-close" onClick={() => setSelectedProject(null)} aria-label="Close preview">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="section-divider" />

        {/* Contact Section */}
        <section id="contact" className="section">
          <RevealSection>
            <span className="section-label">Contact</span>
            <h2>Let's Work <span className="accent-text">Together</span></h2>
            <div className="contact-wrapper">
              <div className="contact-info">
                <h3>Got a project in mind?</h3>
                <p>
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities to be part of your vision. Let's connect!
                </p>
                <div className="contact-channels">
                  <div className="contact-channel">
                    <div className="channel-icon">✉️</div>
                    <div>
                      <div className="channel-label">Email</div>
                      <div className="channel-value">markj@email.com</div>
                    </div>
                  </div>
                  <div className="contact-channel">
                    <div className="channel-icon">📍</div>
                    <div>
                      <div className="channel-label">Location</div>
                      <div className="channel-value">Philippines</div>
                    </div>
                  </div>
                  <div className="contact-channel">
                    <div className="channel-icon">💼</div>
                    <div>
                      <div className="channel-label">LinkedIn</div>
                      <div className="channel-value">linkedin.com/in/markj</div>
                    </div>
                  </div>
                </div>
              </div>
              <form className="contact-form" onSubmit={e => e.preventDefault()}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input id="name" className="form-input" type="text" placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input id="email" className="form-input" type="email" placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" className="form-textarea" placeholder="Tell me about your project..." />
                </div>
                <button type="submit" className="btn btn-primary form-submit">
                  Send Message
                </button>
              </form>
            </div>
          </RevealSection>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <span className="footer-text">© 2026 Mark James Pisngot. Built with React & Vite.</span>
          <div className="footer-links">
            <a href="https://github.com" className="footer-link" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com" className="footer-link" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
