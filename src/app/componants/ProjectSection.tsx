"use client";
import ProjectModal from './ProjectModal';
import { useState } from 'react';
import React from 'react'

function ProjectSection() {
const projects = [
  {
    id: 1,
    title: "AI Summarization Tool",
    tags: ["React", "AWS", "Cloudflare"],
    description: "Summarizes long content into concise insights using AI.",
    fullDescription:
      "An AI-powered tool that transforms lengthy articles or documents into short, actionable summaries. Built with React for the frontend, AWS for scalable infrastructure, and Cloudflare for secure, fast delivery.",
    techStack: ["React", "Node.js", "AWS Lambda", "Cloudflare", "TailwindCSS", "OpenAI API"],
    image: "/project 1.jpeg"
  },
  {
    id: 2,
    title: "Newsletter App",
    tags: ["NextJs", "PayloadCMS", "Cloudflare"],
    description: "A platform to create, manage, and send newsletters with ease.",
    fullDescription:
      "A modern newsletter application featuring an intuitive dashboard to draft, schedule, and send campaigns. Next.js powers fast rendering, PayloadCMS manages content, and Cloudflare ensures speed and security.",
    techStack: ["Next.js", "PayloadCMS", "Cloudflare", "Node.js", "Postgres", "SendGrid API"],
    image: "/project 2.jpeg"
  },
  {
    id: 3,
    title: "Feedback Platform",
    tags: ["TS", "Postgres", "DrizzleORM"],
    description: "A system to collect and manage feedback efficiently.",
    fullDescription:
      "Designed for businesses and teams to gather structured feedback, analyze responses, and track improvements. Built with TypeScript for reliability, Postgres for data storage, and DrizzleORM for type-safe queries.",
    techStack: ["TypeScript", "Postgres", "DrizzleORM", "Express.js", "TailwindCSS", "Chart.js"],
    image: "/project 3.jpeg"
  },
  {
    id: 4,
    title: "AI Quiz Generator",
    tags: ["TS", "NextJs", "DrizzleORM"],
    description: "Generates quizzes from text or topics using AI.",
    fullDescription:
      "Teachers and creators can input text or choose topics, and the app generates multiple-choice quizzes automatically. Developed with TypeScript and Next.js for smooth integration, and DrizzleORM for database handling.",
    techStack: ["TypeScript", "Next.js", "DrizzleORM", "OpenAI API", "Redis", "TailwindCSS"],
    image: "/project 4.jpeg"
  },
  {
    id: 5,
    title: "Form Builder Tool",
    tags: ["React", "NextJs", "TailwindCSS", "Prisma"],
    description: "A drag-and-drop tool to create and manage custom forms.",
    fullDescription:
      "Users can visually design forms, manage submissions, and export data effortlessly. React and Next.js provide a dynamic interface, TailwindCSS ensures clean styling, and Prisma powers type-safe backend operations.",
    techStack: ["React", "Next.js", "TailwindCSS", "Prisma", "Node.js", "MongoDB", "Vercel"],
    image: "/project 5.jpeg"
  },
  {
    id: 6,
    title: "Blog Website",
    tags: ["MDX", "NextJs", "TailwindCSS", "Framer Motion"],
    description: "A sleek, animated blog platform for developers and writers.",
    fullDescription:
      "This blog supports rich MDX content, letting developers embed interactive components in posts. Next.js enables fast performance, TailwindCSS provides modern styling, and Framer Motion adds smooth animations.",
    techStack: ["MDX", "Next.js", "TailwindCSS", "Framer Motion", "GraphQL", "Vercel", "Contentlayer"],
    image: "/project 6.jpeg"
  }
];



    const [selectedProject, setSelectedProject] = useState(null);
    
    const handleProjectClick = (id) => {
        setSelectedProject(id);
    }
    
    const handleCloseModal = () => {
        setSelectedProject(null);
    }
    
    const handleNextProject = () => {
        const currentIndex = projects.findIndex((project) => project.id === selectedProject);
        if (currentIndex === -1) {
            return null;
        }
        const nextIndex = (currentIndex + 1) % projects.length;
        setSelectedProject(projects[nextIndex].id);
    }
    
    const handlePrevProject = () => {
        const currentIndex = projects.findIndex((project) => project.id === selectedProject);
        if (currentIndex === -1) {
            return null;
        }
        const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
        setSelectedProject(projects[prevIndex].id);
    }

  return (
    <div id='projects' className='py-32'>
      <h2 className='text-3xl font-bold text-center mb-12'>Featured Projects</h2>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        {projects.map((project, index)=>(
            <button onClick={() => handleProjectClick(project.id)} key={index} className='bg-gray-800/30 backdrop-blur-sm p-6 rounded-lg border border-gray-700/50 hover:border-purple-500/50 transition-colors hover:shadow-sm text-left'>
                <div className='flex flex-col h-full'>
                  <h3 className='text-lg font-semibold mb-4'>
                   {project.title}
                  </h3>
                  <div className='flex flex-wrap gap-1 mt-auto'>
                    {project.tags.map((tag, index) => (
                        <span key={index} className='px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30'>{tag}</span>
                    ))}
                  </div>
                </div>
            </button>
        ))}
      </div>
      {selectedProject && (
        <ProjectModal 
            project={projects.find((project) => project.id === selectedProject)}
            onClose={handleCloseModal}
            onNext={handleNextProject}
            onPrev={handlePrevProject}
        />
      )}
    </div>
  )
}

export default ProjectSection
