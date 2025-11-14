import BlogCard from '@/components/blogsScreen/BlogCard';
import { BlogPost, blogPosts } from '@/static/dump/staticData';


const BlogPage = () => {
    return (
        <div className="container mx-auto px-4 py-8 mt-[70px]">
            <h1 className="text-xl mb-3">
                Latest Blog Posts
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full place-items-center">
                {blogPosts.map((post: BlogPost, idx: number) => (
                    <BlogCard post={post} key={idx} />
                ))}
                {blogPosts.map((post: BlogPost, idx: number) => (
                    <BlogCard post={post} key={idx} />
                ))}
            </div>

        </div>
    );
};

export default BlogPage;
