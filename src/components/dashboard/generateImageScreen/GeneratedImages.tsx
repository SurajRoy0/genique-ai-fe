"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from 'next/image'
import { generatedImageStore } from '@/store/useStore'
import { getImageUrl } from '@/utils/helperFunctions'
import { BlurFade } from "@/components/magicui/blur-fade";

export interface IGeneratedImage {
  _id?: string;
  url: string;
  sourceUrl?: string;
  isFavorite?: boolean;
  album?: [];
  userId: string;
  metadata: {
    model?: string;
    prompt?: string;
    go_fast?: boolean;
    guidance?: number;
    megapixels?: string;
    num_outputs?: number;
    aspect_ratio?: string;
    output_format?: string;
    output_quality?: number;
    prompt_strength?: number;
    num_inference_steps?: number;
  };
  createdAt?: Date;
  updatedAt?: Date;
}


const GeneratedImages = () => {
  const { generationLoading, images }: any = generatedImageStore((state) => state);


  return (

    <div className='col-span-2 max-xl:aspect-square h-full'>
      <div className='border shadow-lg w-full h-full shadow-white/5 backdrop-blur-xl rounded-lg overflow-hidden text-foreground relative z-10 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/10%)_0%,transparent_60%)] hover:shadow-[0_0_20px_hsl(var(--primary)/10%)] transition-all duration-300 ease-in-out'>
        <span
          className="relative block size-full tracking-wide font-light text-[rgb(255,255,255,100%)]"
          style={{
            maskImage:
              "linear-gradient(-75deg,hsl(var(--primary)) calc(var(--x) + 20%),transparent calc(var(--x) + 30%),hsl(var(--primary)) calc(var(--x) + 100%))",
          }}
        >
          <div className='p-4 flex items-center justify-center border rounded-lg h-full'>
            {generationLoading ? <div className='loader animate-pulse' /> :
              images && images?.length === 0 ?
                <span className='text-xl text-muted-foreground'>No Images Generated!</span> :
                <Carousel
                  opts={{
                    align: "start",
                  }}
                  className="w-full mx-10"
                >
                  <CarouselContent>
                    {images.map((image: IGeneratedImage, index: number) => (
                      <CarouselItem className={`min-w-full aspect-[1/.8]`} key={index}>
                          <div className="relative flex items-center justify-center w-full h-full">
                            <Image src={getImageUrl(image.url) || ''} alt={`image_${index + 1}`} fill className='object-contain h-full w-full' />
                          </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
            }
          </div>
        </span>
      </div>
    </div>
  )
}

export default GeneratedImages;