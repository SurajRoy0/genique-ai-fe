import { Sparkle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { AuroraText } from '../magicui/aurora-text'

const Logo = () => {
  return (
    <Link href={`/`} className='flex items-center gap-2'>
      <Sparkle className='size-6 md:size-7 xl:size-8 animate-pulse' strokeWidth={1.5} />
      <span className='text-[20px] md:text-xl xl:text-2xl font-semibold'>
        <AuroraText>Genique AI</AuroraText>
      </span>
    </Link>
  )
}

export default Logo