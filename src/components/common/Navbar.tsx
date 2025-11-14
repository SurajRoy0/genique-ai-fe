"use client";;
import React from 'react'
import Logo from './Logo'
import Link from 'next/link';
import { userStore } from '@/store/useStore'
import UserInfo from './UserInfo';
import { cn } from '@/utils/helperFunctions';
import AuthScreen from '@/containers/authScreen/AuthScreen';
import { ShinyButton } from '../magicui/shiny-button';
import { ScrollProgress } from '../magicui/scroll-progress';



const NavItems = ({ handleLinkClick }: { handleLinkClick?: () => void }) => {
  return (
    <>
      <Link onClick={() => handleLinkClick?.()} href="/" className="text-md font-medium hover:underline underline-offset-4">
        Home
      </Link>
      <Link onClick={() => handleLinkClick?.()} href="#features" className="text-md font-medium hover:underline underline-offset-4">
        Features
      </Link>
      <Link onClick={() => handleLinkClick?.()} href="/pricing" className="text-md font-medium hover:underline underline-offset-4">
        Pricing
      </Link>
      <Link onClick={() => handleLinkClick?.()} href="#faqs" className="text-md font-medium hover:underline underline-offset-4">
        FAQs
      </Link>
      <Link onClick={() => handleLinkClick?.()} href="/blogs" className="text-md font-medium hover:underline underline-offset-4">
        Blogs
      </Link>
    </>
  );
};


const Navbar = () => {
  const [isHamburgerOpen, setIsHamburgerOpen] = React.useState(false);
  const userData: any = userStore((state) => state.user);
  const handleHamburgerClick = () => {
    setIsHamburgerOpen(!isHamburgerOpen);
  };
  const handleLinkClick = () => {
    setIsHamburgerOpen(false);
  };
  return (
    <div className='px-5  md:px-10 lg:px-32 xl:px-60 fixed top-4 z-50 w-full'>
      <div className={cn("w-full bg-background/60 backdrop-blur-md overflow-hidden rounded-full relative")
      }>
        <header className='flex items-center justify-between px-3 h-[60px]'>
          <Logo />
          <nav className='ml-auto max-md:hidden flex items-center justify-center gap-6'>
            <NavItems />
          </nav>
          {userData ? (
            <Link href="/account/dashboard" className="ml-6">
              <UserInfo isLandingPage user={userData} />
            </Link>
          ) : (
            <div className="ml-6">
              <AuthScreen >
                <ShinyButton className="font-bold rounded-full">
                  Log In
                </ShinyButton>
              </AuthScreen>
            </div>
          )}

        </header>
        <div className='px-5'>
          <ScrollProgress />
        </div>

      </div>

      {/* mobile navigation */}
      <div className={`md:hidden fixed right-0 top-[100px] z-50 bg-background/60 backdrop-blur-md rounded-tl-xl
      rounded-bl-xl border border-r-none
      transition-all duration-300 ease-in-out flex items-center j
      `}
        style={{
          transform: isHamburgerOpen ? 'translateX(0)' : 'translateX(calc(100% - 48px))',
        }}
      >
        <div
          onClick={handleHamburgerClick}
          className="relative w-12 cursor-pointer flex items-center justify-center border-r-[1px] h-16 border-white/50"
        >
          <span className="transform rotate-90 origin-center text-foreground">
            {isHamburgerOpen ? "CLOSE" : "OPEN"}
          </span>
        </div>

        <nav className='grid grid-cols-3 gap-6 px-10 py-8'>
          <NavItems handleLinkClick={handleLinkClick} />
        </nav>

      </div>
    </div>
  )
}

export default Navbar