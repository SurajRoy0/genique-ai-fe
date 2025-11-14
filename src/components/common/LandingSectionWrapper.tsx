import { cn } from '@/utils/helperFunctions';
import React, { ReactNode } from 'react'

const LandingSectionWrapper = (
    { children, btnText, title, subtitle, id, className }:
        { children: ReactNode; title: string, subtitle: string, btnText: string, id: string; className?: string }
) => {
    return (
        <section id={id} className={"w-full flex py-32 flex-col items-center justify-center"}>
            <div className="w-full container mx-auto flex flex-col items-center justify-center space-y-8">
                <div className="text-center flex flex-col items-center justify-center">
                    <div className="border-2 py-2 px-6 rounded-full border-[#9c40ff]">
                        <span className=" text-xl inline bg-gradient-to-r from-[#ffaa00] via-[#9c40ff] to-[#ffaa00] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent">
                            {btnText}
                        </span>
                    </div>
                    <h1 className="mt-8 capitalize text-4xl font-bold">
                        {title}
                    </h1>
                    <p className="text-base text-muted-foreground max-w-3xl mt-4">
                        {subtitle}
                    </p>
                </div>
            </div>
            <div className={cn("w-full mt-16", className)}>
                {children}
            </div>
        </section>
    )
}

export default LandingSectionWrapper