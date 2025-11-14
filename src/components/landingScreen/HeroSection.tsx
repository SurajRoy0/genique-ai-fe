import React from 'react'
import gallery1 from "../../../public/hero-images/Charismatic Young Man with a Warm Smile and Stylish Tousled Hair.jpeg"
import gallery4 from "../../../public/hero-images/Confident Woman in Urban Setting.jpeg"
import gallery5 from "../../../public/hero-images/Futuristic Helmet Portrait.jpeg"
import gallery7 from "../../../public/hero-images/Futuristic Woman in Armor.jpeg"
import gallery8 from "../../../public/hero-images/Poised Elegance of a Young Professional.jpeg"
import image1 from "../../../public/avatars/AutumnTechFocus.jpeg"
import image3 from "../../../public/avatars/Radiant Comfort.jpeg"
import image5 from "../../../public/avatars/Golden Hour Contemplation.jpeg"
import Image from 'next/image';
import { cn } from '@/utils/helperFunctions'
import { Marquee } from '../magicui/marquee'
import { Meteors } from '../magicui/meteors'
import { TypingAnimation } from '../magicui/typing-animation'
import { ShimmerButton } from '../magicui/shimmer-button'
import AuthScreen from '@/containers/authScreen/AuthScreen'


const images = [
    {
        img: gallery1,
    },
    {
        img: gallery4,
    },
    {
        img: gallery5,
    },
    {
        img: gallery7,
    },
    {
        img: gallery8,
    },
    {
        img: image1,
    },
    {
        img: image3
    },
    {
        img: image5,
    },
];

const MarqueeColumn = ({ reverse, duration, className }: {
    reverse?: boolean;
    duration?: string;
    className?: string;
}) => {
    return (
        <Marquee reverse={reverse} pauseOnHover className={cn("w-full relative h-full flex flex-col justify-center items-center", className)} vertical
            style={{
                "--duration": duration,
            } as React.CSSProperties}
        >
            {images.sort(() => Math.random() - 0.5).map(({ img }, idx) => (
                <Image key={idx} src={img} alt="image" priority className='w-full h-full object-cover rounded-lg' />
            ))}
        </Marquee>
    );
}


const HeroSection: React.FC = () => {
    return (
        <section className="relative overflow-hidden h-screen w-screen">
            <Meteors className='z-50' />
            <div className=" absolute inset-0  z-40 flex flex-col items-center justify-center space-y-6  bg-black/30 h-full max-lg:px-10 pt-20">
                <TypingAnimation className="text-3xl md:text-4xl lg:text-5xl font-bold text-shadow-glow max-w-4xl text-center">
                    Unlock Unlimited Possibilities with Genique AI
                </TypingAnimation>

                <p className="sm:text-lg text-foreground text-shadow-glow text-center max-w-7xl pb-5">
                    Our platform offers a wide range of features designed to enhance your image creation experience. From easy-to-use editing tools to powerful AI-powered image generation, we have everything you need to bring your ideas to life.
                </p>
                <AuthScreen initialForm='register'>
                    <ShimmerButton>
                        <span className="text-xl font-semibold text-foreground py-1">
                            EXPLORE NOW
                        </span>
                    </ShimmerButton>
                </AuthScreen>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 w-full h-full">
                <MarqueeColumn reverse duration='120s' />
                <MarqueeColumn duration='120s' />
                <MarqueeColumn reverse duration='120s' className='hidden sm:flex' />
                <MarqueeColumn duration='120s' className='hidden md:flex' />
                <MarqueeColumn reverse duration='120s' className='hidden lg:flex' />
                <MarqueeColumn duration='120s' className='hidden xl:flex' />
                {/* <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black"></div> */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/4 bg-gradient-to-t from-black"></div>
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black"></div>
            </div>
        </section>
    );
};

export default HeroSection



