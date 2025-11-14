import { BlurFade } from '@/components/magicui/blur-fade'
import { IImage } from '@/interfaces';
import { getImageUrl, parseAspectRatio } from '@/utils/helperFunctions';
import { CalendarArrowDown } from 'lucide-react';
import Image from 'next/image'
import React from 'react';
import dayjs from 'dayjs';

interface IGalleryCardProps {
    idx: number;
    image: IImage;
    setSelectImage: (image: IImage) => void
}

const GalleryCard: React.FC<IGalleryCardProps> = React.memo(({ idx, image, setSelectImage }) => {
    const aspectRatio = parseAspectRatio(image.metadata.aspect_ratio as string) || "1/1";

    return (
        <BlurFade delay={0.25 + idx * 0.05} inView>
            <div onClick={() => setSelectImage(image)} className='relative overflow-hidden rounded-md transition-transform group cursor-pointer'>
                <div className='absolute z-20 bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent transform md:translate-y-full
        md:group-hover:translate-y-0 transition-all duration-300 ease-linear p-2 
      '>
                    <div className={'flex items-center gap-1'}>
                        <CalendarArrowDown className='size-3' />
                        <span className="text-sm">
                            {dayjs(image?.createdAt).format('MMM D, YYYY h:mm A')}
                        </span>
                    </div>

                </div>
                <div className="relative w-full"
                    style={{
                        aspectRatio
                    }}
                >
                    <Image
                        src={getImageUrl(image.url) as string}
                        alt={image.metadata.prompt as string}
                        fill
                        className="object-cover group-hover:scale-110 transition-all duration-300 ease-linear"
                    />
                </div>

            </div>
        </BlurFade>
    )
})

export default GalleryCard