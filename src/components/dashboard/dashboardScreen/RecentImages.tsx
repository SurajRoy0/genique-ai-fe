"use client";;
import Link from 'next/link';
import Gallery from '../galleryScreen/Gallery'
import { useMedia } from '@/hooks/useMedia';
import { ExternalLinkIcon } from 'lucide-react';
import CardWrapperTwo from '@/components/common/CardWrapperTwo';
import CardWrapper from '@/components/common/CardWrapper';

const RecentImages = () => {
  const {
    galleryLoading,
  } = useMedia()
  return (
    <>
      <div className='mb-5'>
        <div className='flex items-center justify-between'>
          <div>
            <h5 className='text-xl font-bold'>
              Recent Images
            </h5>
            <p className='text-md text-muted-foreground'>Here are the recent images you had generated</p>
          </div>
          <CardWrapper className='w-fit px-4 py-[6px]'>
            <Link href={`/account/gallery`} className='flex items-center text-md text-muted-foreground gap-1'>
              Gallery<ExternalLinkIcon strokeWidth={1.4} size={15} />
            </Link>
          </CardWrapper>
        </div>
      </div>
      <Gallery isLoading={galleryLoading} />
    </>
  )
}

export default RecentImages