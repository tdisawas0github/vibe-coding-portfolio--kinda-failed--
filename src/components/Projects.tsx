'use client'

import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Box, Float } from '@react-three/drei'
import { ExternalLink, Github } from 'lucide-react'

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  demoUrl: string
  githubUrl: string
  color: string
}

function ProjectCube({ color }: { color: string }) {
  return (
    <Float speed={1.4} rotationIntensity={1} floatIntensity={2}>
      <Box args={[1, 1, 1]}>
        <meshStandardMaterial color={color} />
      </Box>
    </Float>
  )
}

function ProjectCard({ title, description, tech, demoUrl, githubUrl, color }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
    >
      <div className="h-48 mb-4 rounded-lg overflow-hidden">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <ProjectCube color={color} />
        </Canvas>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/80 mb-4">{description}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((item, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-white/20 text-white text-sm rounded-full"
          >
            {item}
          </span>
        ))}
      </div>
      
      <div className="flex gap-4">
        <motion.a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 25px rgba(255, 255, 255, 0.2)"
          }}
          whileTap={{ scale: 0.98 }}
          className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-white to-gray-100 text-black rounded-xl hover:from-gray-100 hover:to-white transition-all duration-300 font-medium shadow-lg"
        >
          <ExternalLink size={16} className="group-hover:rotate-12 transition-transform duration-300" />
          Live Demo
        </motion.a>
        <motion.a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 25px rgba(255, 255, 255, 0.1)"
          }}
          whileTap={{ scale: 0.98 }}
          className="group flex items-center gap-2 px-6 py-3 border-2 border-white/30 text-white rounded-xl hover:border-white/50 hover:bg-white/10 transition-all duration-300 font-medium backdrop-blur-sm"
        >
          <Github size={16} className="group-hover:scale-110 transition-transform duration-300" />
          Code
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const projects: ProjectCardProps[] = [
    {
      title: "3D Portfolio Website",
      description: "An interactive portfolio website built with Three.js and React, featuring immersive 3D animations and smooth user interactions.",
      tech: ["React", "Three.js", "TypeScript", "Framer Motion"],
      demoUrl: "#",
      githubUrl: "#",
      color: "#FF6B6B"
    },
    {
      title: "WebGL Game Engine",
      description: "A lightweight game engine built from scratch using WebGL, featuring physics simulation and particle systems.",
      tech: ["WebGL", "JavaScript", "GLSL", "Canvas API"],
      demoUrl: "#",
      githubUrl: "#",
      color: "#4ECDC4"
    },
    {
      title: "AR Product Visualizer",
      description: "An augmented reality application that allows users to visualize 3D products in their real environment using WebXR.",
      tech: ["WebXR", "Three.js", "React", "Machine Learning"],
      demoUrl: "#",
      githubUrl: "#",
      color: "#45B7D1"
    },
    {
      title: "Real-time Chat App",
      description: "A modern chat application with real-time messaging, file sharing, and video calls built with WebRTC and Socket.io.",
      tech: ["Socket.io", "WebRTC", "Node.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "#",
      color: "#96CEB4"
    },
    {
      title: "AI Art Generator",
      description: "An AI-powered application that generates artistic images based on text prompts, featuring a beautiful 3D interface.",
      tech: ["Python", "TensorFlow", "FastAPI", "Three.js"],
      demoUrl: "#",
      githubUrl: "#",
      color: "#FECA57"
    },
    {
      title: "Blockchain Visualizer",
      description: "An interactive 3D visualization of blockchain networks, showing transactions and blocks in real-time with stunning animations.",
      tech: ["Web3.js", "Three.js", "Ethereum", "D3.js"],
      demoUrl: "#",
      githubUrl: "#",
      color: "#FF9FF3"
    }
  ]

  return (
    <section className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Featured Projects</h2>
          <p className="text-base lg:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Here are some of my favorite projects that showcase my passion for 
            creating immersive digital experiences and cutting-edge web applications
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
