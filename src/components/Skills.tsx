'use client'

import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Code, Zap, Cpu, Database } from 'lucide-react'

function FloatingIcon({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.4} rotationIntensity={1} floatIntensity={2} position={position}>
      <mesh>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshNormalMaterial transparent opacity={0.8} />
      </mesh>
    </Float>
  )
}

function Skills3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <FloatingIcon position={[-2, 1, 0]} />
      <FloatingIcon position={[2, -1, 0]} />
      <FloatingIcon position={[0, 1.5, -1]} />
      <FloatingIcon position={[-1.5, -1, 1]} />
      <FloatingIcon position={[1.5, 0.5, 1]} />
      <FloatingIcon position={[0, -1.5, 0]} />
    </>
  )
}

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
      icon: <Code className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Backend Development', 
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'],
      icon: <Database className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: '3D & Graphics',
      skills: ['WebGL', 'Three.js', 'Blender', 'GSAP', 'Canvas API', 'WebXR'],
      icon: <Cpu className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Tools & Deployment',
      skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma', 'VS Code'],
      icon: <Zap className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Skills & Expertise</h2>
          <p className="text-base lg:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit for creating exceptional digital experiences 
            through modern web technologies and creative innovation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-96"
          >
            <Canvas camera={{ position: [0, 0, 5] }}>
              <Skills3D />
            </Canvas>
          </motion.div>

          <div className="grid gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      className="px-3 py-1 bg-white/20 text-white text-sm rounded-full hover:bg-white/30 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
