import React from 'react'
import { getPayload } from '../../lib/payload'
import Link from 'next/link'
import Image from 'next/image'

// function formatDate(timestamp) {
//   return timestamp.toLocalDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
// }
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const PostsSection = async () => {
  const payload = await getPayload()
  const posts = await payload.find({
    collection: 'posts',
    limit: 3,
    sort: '-createdAt',
    where: { includeInBlog: { equals: true } },
  })
  console.log(posts)
  return (
    <div id="blog">
      <h2 className="text-3xl font-bold text-center mb-12">Latest From The Blog</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {posts?.docs?.map((post) => (
          <Link
            className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-lg border border-gray-700/50 hover:border-purple-500/50 transition-colors hover:shadow-sm text-left"
            href={`/posts/${post.id}`}
            key={post.id}
          >
            <Image
              src={post.feturedImage?.url || '/default-image.jpg'}
              alt={post.title}
              width={600}
              height={400}
              className="w-full h-auto object-cover mb-4 rounded-lg"
            />
            <article>
              <h3 className="text-2xl font-semibold">{post.title}</h3>
            </article>
            <time className="text-slate-300">{formatDate(post.createdAt)}</time>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default PostsSection
