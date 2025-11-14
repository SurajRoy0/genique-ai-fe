import React, { ReactNode } from 'react'

interface ISectionWrapper {
    children: ReactNode;
    title: string;
    description: string;
    actionBtn?:ReactNode;
}

const SectionWrapper: React.FC<ISectionWrapper> = ({ children, title, description, actionBtn }) => {
    return (
        <section className='container mx-auto'>
            <div className='flex items-center justify-between mb-6'>
                <div>
                    <h1 className='text-lg sm:text-xl font-semibold'>{title}</h1>
                    <p className='text-sm sm:text-base text-muted-foreground'>{description}</p>
                </div>
                {actionBtn && actionBtn}
            </div>
            {children}
        </section>
    )
}

export default SectionWrapper