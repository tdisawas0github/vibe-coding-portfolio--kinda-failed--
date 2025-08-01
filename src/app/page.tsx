'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

// Dynamic imports to prevent hydration issues
const Navigation = dynamic(() => import('@/components/Navigation'), {
  ssr: false,
  loading: () => <div className="h-16 bg-transparent" />
})

const LoadingScreen = dynamic(() => import('@/components/LoadingScreen'), {
  ssr: false
})

const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
      <div className="text-white text-2xl">Loading 3D Scene...</div>
    </div>
  )
})

const About = dynamic(() => import('@/components/About'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900" />
})

const Skills = dynamic(() => import('@/components/Skills'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
})

const Projects = dynamic(() => import('@/components/Projects'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-black" />
})

const Contact = dynamic(() => import('@/components/Contact'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
})

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <LoadingScreen />
      </Suspense>
      <main className="min-h-screen">
        <Navigation />
        <section id="home">
          <Hero3D />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </>
  )
}
