'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: React.ReactNode
  className?: string
  /** Seconds to wait before animating in. */
  delay?: number
  /** Direction the element travels from as it reveals. */
  y?: number
  as?: 'div' | 'li' | 'span'
} & Omit<HTMLMotionProps<'div'>, 'children'>

/**
 * Fade-and-rise on scroll. Honours prefers-reduced-motion by rendering static.
 */
export function Reveal({ children, className, delay = 0, y = 18, as = 'div', ...rest }: RevealProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
