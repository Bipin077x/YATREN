import React, { useEffect, useState } from 'react'

interface PageTransitionProps {
  children: React.ReactNode
  pageKey: string
}

export function PageTransition({ children, pageKey }: PageTransitionProps) {
  const [displayChildren, setDisplayChildren] = useState(children)
  const [transitionStage, setTransitionStage] = useState<'fadeIn' | 'fadeOut'>('fadeIn')

  useEffect(() => {
    if (children !== displayChildren) {
      // Respect user preference for reduced motion
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplayChildren(children)
        return
      }

      setTransitionStage('fadeOut')
      // Shorter timeout for snappier page transitions
      const timeout = setTimeout(() => {
        setDisplayChildren(children)
        setTransitionStage('fadeIn')
      }, 200) 
      return () => clearTimeout(timeout)
    }
  }, [children, displayChildren, pageKey])

  return (
    <div
      className={`transition-all duration-300 transform ${
        transitionStage === 'fadeIn' 
          ? 'opacity-100 translate-y-0 scale-100 blur-none' 
          : 'opacity-0 translate-y-4 scale-[0.99] blur-[2px]'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      {displayChildren}
    </div>
  )
}
