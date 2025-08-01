# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

This is a modern 3D portfolio website built with Next.js, TypeScript, Tailwind CSS, and Three.js.

## Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js with React Three Fiber and Drei
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Project Structure
- Use the `/src` directory structure
- Components should be in `/src/components`
- 3D scenes and objects should be in `/src/components/3d`
- Utilities and helpers in `/src/lib`

## Coding Guidelines
- Use modern React patterns with hooks and functional components
- Implement responsive design with Tailwind CSS
- Create reusable 3D components with React Three Fiber
- Add smooth animations with Framer Motion
- Follow TypeScript best practices with proper typing
- Use modern ES6+ features and async/await
- Implement performance optimizations for 3D rendering

## 3D Specific Guidelines
- Use `@react-three/fiber` for React Three.js integration
- Use `@react-three/drei` for common 3D utilities and helpers
- Implement proper lighting for 3D scenes
- Use `Suspense` for loading 3D assets
- Optimize performance with proper dispose methods
- Add interactive elements with mouse/touch controls
