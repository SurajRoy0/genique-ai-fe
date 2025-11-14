import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { BlogPost, blogPosts } from '@/static/dump/staticData'
import BlogCard from './BlogCard'
import LandingSectionWrapper from '../common/LandingSectionWrapper'


const BlogsSection = () => {
    return (
        <LandingSectionWrapper
            btnText="PRICING"
            title="Choose the plan that fits your needs"
            subtitle="Chooses an affordable plan that is packed with the best features for engaging your audience, creating customer loyalty and driving sales."
            id={"blogs"}
            className='container relative px-5 sm:px-20 '
        >
            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full"
            >
                <CarouselContent>
                    {blogPosts.map((post: BlogPost, idx: number) => (
                        <CarouselItem
                            key={idx}
                            className="basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                        >
                            <BlogCard post={post} />
                        </CarouselItem>
                    ))}
                         {blogPosts.map((post: BlogPost, idx: number) => (
                        <CarouselItem
                            key={idx}
                            className="basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                        >
                            <BlogCard post={post} />
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </LandingSectionWrapper>
    )
}

export default BlogsSection