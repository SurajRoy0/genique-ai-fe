import { cn } from '@/utils/helperFunctions'
import React, { ReactNode } from 'react'

interface CardWrapperProps {
  children: ReactNode
  className?: string
  innerClassName?: string
}

const CardWrapper: React.FC<CardWrapperProps> = ({ children, className, innerClassName }) => {
  // const loading = false
  return (
    <div
      className={cn(
        'border shadow-lg w-full shadow-white/5 backdrop-blur-xl rounded-lg overflow-hidden text-foreground relative z-10 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/10%)_0%,transparent_60%)] hover:shadow-[0_0_20px_hsl(var(--primary)/10%)] transition-all duration-300 ease-in-out',
        className
      )}
    >
      <span
        className={cn(
          'relative block size-full tracking-wide  font-light text-[rgb(255,255,255,100%)]',
          innerClassName,
        )}
        style={{
          maskImage:
            'linear-gradient(-75deg,hsl(var(--primary)) calc(var(--x) + 20%),transparent calc(var(--x) + 30%),hsl(var(--primary)) calc(var(--x) + 100%))',
        }}
      >
        {children}
      </span>
    </div>
  )
}

export default CardWrapper
