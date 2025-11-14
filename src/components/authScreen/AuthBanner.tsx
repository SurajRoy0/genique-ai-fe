import Image from 'next/image'
import React from 'react'
import Logo from '../common/Logo'
import loginPageImage from '../../../public/Abstract Curves and Colors.jpeg'

const AuthBanner = () => {
    return (
        <div className='relative flex flex-col bg-muted p-10 text-primary-foreground'>
            <div className='w-full h-[30%] absolute left-0 top-0 z-10 bg-gradient-to-t from-transparent to-black/50' />
            <div className='w-full h-[30%] absolute left-0 bottom-0 z-10 bg-gradient-to-b from-transparent to-black/50' />
            <Image src={loginPageImage} alt={`login image`} fill className='h-full w-full object-cover' />
            <div className='relative z-20 flex items-center'>
                <Logo />
            </div>
            <div className='relative z-20 mt-auto'>
                <blockquote className='space-y-2'>
                    <p className='text-lg'>
                        &ldquo;Genique AI is a game changer for me. I have been able to generate high quality professional headshots within minutes. It has saved me countless hours of work and cost as well.&rdquo;
                    </p>
                    <footer className='text-sm'>
                        Suraj Roy
                    </footer>
                </blockquote>
            </div>
        </div>
    )
}

export default AuthBanner