import CardWrapperTwo from '../common/CardWrapperTwo'
import { BlogPost } from '@/static/dump/staticData'
import Image from 'next/image'
import { Link2 } from 'lucide-react';
import Link from 'next/link'
import { cn } from '@/utils/helperFunctions'

const BlogCard = ({ post, className }: { post: BlogPost; className?:string }) => {
    return (
        <CardWrapperTwo
            className={cn("w-full h-full",className)}
        >
            <div className="relative">
                <Image
                    src={post?.coverImage}
                    alt={post?.title}
                    className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                    <span className="border border-white px-2 py-1 text-xs rounded-full">
                        {post?.category}
                    </span>
                </div>
                <div className="absolute bottom-1 left-0 w-full px-4 flex justify-between items-center mt-4">
                    <span className="text-sm text-foreground">
                        {post?.date}
                    </span>
                    <span className="text-sm text-foreground">
                        {post?.author}
                    </span>
                </div>
            </div>
            <div className="flex-1 p-6">
                <h2 className="text-md font-semibold line-clamp-2">
                    {post?.title}
                </h2>
                <p className="text-muted-foreground text-sm mt-2 line-clamp-3">
                    {post?.excerpt}
                </p>
                <Link href={'/blogs/1'} className='flex items-center gap-2 p-0 mt-2' >
                    READ MORE <Link2 />
                </Link>
            </div>
        </CardWrapperTwo>
    )
}

export default BlogCard