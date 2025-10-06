import ProjectSection from '../componants/ProjectSection'
import PostsSection from '../componants/PostsSection'
import Link from 'next/link'

export default function Home() {
  return (
    <div id="about" className="container mx-auto px-6 py-12  pb-20 sm:p-20">
      <div className="relative">
        <div className="opacity-20">
          <div className="absolute top-0 right-0 sm:w-[600px] sm:h-[600px] w-[300px] h-[300px] bg-purple-700/50 rounded-full blur-3xl"></div>
          <div className="absolute top-4  right-4 sm:w-[400px] sm:h-[400px] w-[150px] h-[150px] bg-purple-500/50 rounded-full blur-2xl"></div>
          <div className="absolute top-8 right-8 sm:w-[300px] sm:h-[300px] w-[100px] h-[100px] bg-purple-400/50 rounded-full blur-xl"></div>
        </div>
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold leading-12">
            Hi! I am Zohaib Sarwar
            <span className="block text-purple-600">Full Stack Web Developer</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 leading-8">
            I create custom web solutions that drive results, from Full Stack Development to SEO
            strategies, helping your business stand out and succeed online. Let’s build something
            great together!
          </p>
        </div>
        <div className="flex mt-10 gap-4">
          <Link
            href="/posts/4"
            className="px-8 py-3 text-white rounded-lg  bg-purple-600 hover:bg-purple-500"
          >
            About Me
          </Link>
          <button className="px-8 py-3 rounded-lg border border-gray-600 hover:border-purple-500 hover:text-purple-500">
            Contact Me
          </button>
        </div>
      </div>
      <ProjectSection />
      <PostsSection />
    </div>
  )
}
