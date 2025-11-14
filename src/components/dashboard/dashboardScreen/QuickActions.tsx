import Link from 'next/link'
import { CreditCardIcon, PlusIcon, Wand2Icon } from 'lucide-react'
import { Button } from '../../ui/button'
import CardWrapper from '@/components/common/CardWrapper'

const QuickActions = () => {
  return (
    <CardWrapper>
    <div className='w-full space-y-5 p-5'>
      <div>
        <h5 className='text-xl font-bold'>
          Quick Actions
        </h5>
        <p className='text-md text-muted-foreground'>Get started with common actions</p>
      </div>
      <div className='grid gap-4'>
      <CardWrapper>
      <Button type="submit" className={`w-full text-foreground hover:scale-110 transition-all duration-200`}>
          <Link href="/account/generate-image"className='flex items-center' >
            <Wand2Icon className='mr-2 h-4 w-4' /> Generate Image
          </Link>
        </Button>
        </CardWrapper>

        <CardWrapper>
        <Button type="submit" className={`w-full text-foreground hover:scale-110 transition-all duration-200`}>
          <Link href="/account/models" className='flex items-center'>
            <PlusIcon className='mr-2 h-4 w-4' /> Train New Model
          </Link>
        </Button>
        </CardWrapper>

        <CardWrapper>
        <Button type="submit" className={`w-full text-foreground hover:scale-110 transition-all duration-200`}>
          <Link href="/account/billing" className='flex items-center'>
            <CreditCardIcon className='mr-2 h-4 w-4' /> Billing
          </Link>
        </Button>
        </CardWrapper>
      </div>
    </div>
    </CardWrapper>
  )
}

export default QuickActions