import { cn } from '@/utils/helperFunctions'
import React from 'react'

const Loader = ({className}:{className?:string}) => {
  return (
    <div className={cn('w-full h-full flex items-center justify-center',
      className
    )}>
        <div className='loader'/>
    </div>
  )
}

export default Loader