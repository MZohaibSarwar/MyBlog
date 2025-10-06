import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from '../../../../lib/payload'
import { RichText as SerializedRichText } from '@payloadcms/richtext-lexical/react'

const Page = async ({ params }) => {
  const { postId } = await params
  const payload = await getPayload()
  const post = await payload.find({
    collection: 'posts',
    where: {
      id: { equals: postId },
    },
  })
  if (!post) {
    return <div>Post not found</div>
  }
  const data = post.docs[0]

  return (
    <div className="container mx-auto px-6 sm:px-20 py-12 sm:py-20">
      <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
      <Image
        src={data.feturedImage?.url || '/default-image.jpg'}
        alt={data.title}
        width={800}
        height={600}
        className="w-full h-auto object-cover mb-6 rounded-lg"
      />
      <div>
        <SerializedRichText data={data.content} className="payload-richtext mb-8" />
      </div>
      <Link href="/" className="px-8 py-3 rounded-md bg-purple-600 text-white">
        Back to Home
      </Link>
    </div>
  )
}

export default Page
