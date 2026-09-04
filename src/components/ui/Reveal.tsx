import React from 'react'
import type { HTMLAttributes } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

type AnimationType = 'fade-up' | 'fade-in' | 'scale-up' | 'slide-in-right' | 'slide-in-left'

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  animation?: AnimationType
  delay?: number
  duration?: number
  threshold?: number
  triggerOnce?: boolean
  className?: string
}

export function Reveal({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 800,
  threshold = 0.1,
  triggerOnce = true,
  className = '',
  ...props
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal({ threshold, triggerOnce })

  // Base styles before animation
  let baseStyle = 'opacity-0'
  
  if (animation === 'fade-up') baseStyle += ' translate-y-8'
  if (animation === 'scale-up') baseStyle += ' scale-95 translate-y-4'
  if (animation === 'slide-in-right') baseStyle += ' translate-x-8'
  if (animation === 'slide-in-left') baseStyle += ' -translate-x-8'

  // Final styles after animation triggers
  const visibleStyle = 'opacity-100 translate-y-0 translate-x-0 scale-100'

  return (
    <div
      ref={ref}
      className={`transition-all ${isVisible ? visibleStyle : baseStyle} ${className}`}
      style={{ 
        transitionDuration: `${duration}ms`, 
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delay}ms`
      }}
      {...props}
    >
      {children}
    </div>
  )
}
