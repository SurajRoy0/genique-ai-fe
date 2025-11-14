import { cn } from '@/utils/helperFunctions'
import React, { ReactNode } from 'react'

const CardWrapperTwo = ({ children, className }: { children: ReactNode, className?: string }) => {
    return (
        <figure
            className={cn(
                "overflow-hidden rounded-lg",
                // animation styles
                "transition-all duration-200 ease-in-out hover:scale-[103%]",
                // dark styles
                "transform-gpu bg-transparent backdrop-blur-md [border:1px_solid_rgba(255,255,255,.1)] [box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]",
                className
            )}
        >{
                children
            }</figure>
    )
}

export default CardWrapperTwo