import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BlogPost, blogPosts } from '@/static/dump/staticData'
import promptImg from "../../../public/blogs/prompt.jpg"

const BlogDetailsScreen = () => {
  const post: BlogPost | undefined = blogPosts[0]

  if (!post) return <div className="text-center py-20">Post not found.</div>

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 mt-[70px]">
      {/* SEO Metadata */}
      <title>{post.seoTitle}</title>
      <meta name="description" content={post.seoDescription} />
      <meta property="og:title" content={post.seoTitle} />
      <meta property="og:description" content={post.seoDescription} />
      <meta property="og:image" content={typeof post.coverImage === 'string' ? post.coverImage : ''} />

      {/* Blog Title */}
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-muted-foreground text-sm mb-4">
        By {post.author} · {new Date(post.date).toLocaleDateString()}
      </div>

      {/* Social Share */}
      <div className="flex gap-3 mb-6">
        <Link href={`https://twitter.com/intent/tweet?text=${post.title}&url=https://yourdomain.com/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
          <button className="text-blue-500 hover:underline">Share on Twitter</button>
        </Link>
        <Link href={`https://www.linkedin.com/sharing/share-offsite/?url=https://yourdomain.com/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
          <button className="text-blue-700 hover:underline">Share on LinkedIn</button>
        </Link>
        <Link href={`https://www.facebook.com/sharer/sharer.php?u=https://yourdomain.com/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
          <button className="text-blue-600 hover:underline">Share on Facebook</button>
        </Link>
      </div>

      {/* Cover Image */}
      {/* {typeof post.coverImage === 'string' && ( */}
        <Image
          src={promptImg}
          alt={post.title}
          width={800}
          height={450}
          className="rounded-lg mb-6 w-full object-cover"
        />
      {/* )} */}

      {/* Table of Contents (placeholder or dynamic in future) */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Table of Contents</h2>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
          <li><a href="#section-1" className="hover:underline">What is Prompt Writing?</a></li>
          <li><a href="#section-2" className="hover:underline">How Prompts Affect Output</a></li>
          <li><a href="#section-3" className="hover:underline">Examples of Good Prompts</a></li>
        </ul>
      </div>

      {/* Main Content */}
      <article className="prose prose-invert max-w-none">
        <h2 id="section-1">What is Prompt Writing?</h2>
        <p>Prompt writing is the art of describing the image you want to generate using natural language...</p>

        <h2 id="section-2">How Prompts Affect Output</h2>
        <p>Different prompt styles lead to drastically different AI-generated photos. For example...</p>
        <Image
          src={post.coverImage}
          alt="Sample AI photo result"
          width={700}
          height={400}
          className="rounded-md"
        />

        <h3>Prompt Example:</h3>
        <pre className=' text-wrap'>
          <code className="language-text">
            {"a cinematic portrait of a young woman wearing a red cloak, soft lighting, forest background"}
          </code>
        </pre>

        <p>
          Want to try it out?{' '}
          <Link href="/generate" className="text-primary underline font-medium">
            Try it on Flux-Dev now →
          </Link>
        </p>
      </article>

      {/* Related Posts */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Related Posts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {blogPosts
            .filter((b) => b.slug !== post.slug && b.tags.some(tag => post.tags.includes(tag)))
            .slice(0, 2)
            .map((related) => (
              <Link href={`/blog/${related.slug}`} key={related.slug}>
                <div className="border rounded-md p-4 hover:shadow-sm transition">
                  <h3 className="text-lg font-medium">{related.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{related.excerpt}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}

export default BlogDetailsScreen
