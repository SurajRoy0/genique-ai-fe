import Link from 'next/link'
import React from 'react'
import Logo from './Logo'
import { Twitter, Facebook, Linkedin, Instagram } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="">
      <div className="mx-auto py-10">
        <div className="flex flex-col items-center gap-6">
          <Logo />
          <nav className="flex gap-4">
            <Link href="/about" className="text-sm text-gray-600 hover:underline">
              About
            </Link>
            <Link href="/services" className="text-sm text-gray-600 hover:underline">
              Features
            </Link>
            <Link href="/blog" className="text-sm text-gray-600 hover:underline">
              Blogs
            </Link>
            <Link href="/pricing" className="text-sm text-gray-600 hover:underline">
              Pricing
            </Link>
            <Link href="/faqs" className="text-sm text-gray-600 hover:underline">
              Faqs
            </Link>
            <Link href="/services" className="text-sm text-gray-600 hover:underline">
              Features
            </Link>
          </nav>
             {/* Social links using lucide icons */}
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-500"
          >
            <Twitter size={20} />
          </Link>
          <Link
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-500"
          >
            <Facebook size={20} />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-500"
          >
            <Linkedin size={20} />
          </Link>
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-500"
          >
            <Instagram size={20} />
          </Link>
        </div>
        </div>
      </div>

      {/* Bottom footer with copyright and policies */}
      <div className="flex flex-col gap-2 sm:flex-row py-6 w-full items-center border-t px-20">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Genique AI Inc. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/terms" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-xs hover:underline underline-offset-4">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
