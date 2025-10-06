import Image from "next/image";
import { useRef } from "react";

export default function ProjectModal ({project, onClose, onNext, onPrev}) {
    const modalRef = useRef(null);
    const handleClickOutside = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            onClose();
        }
    }; 
    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50" onClick={handleClickOutside} ref={modalRef}>
            <div ref={modalRef} className="bg-gray-900 rounded-lg max-w-4xl w-11/12 p-10 max-h-[90vh] overflow-y-auto h-10/12" onClick={ (e) => e.stopPropagation()} >
                <div className="flex justify-between">
                    <h2 className="text-2xl font-bold text-purple-50">{project.title}</h2>
                    <button onClick={onClose} className="absolute top-2 right-2 px-4 py-2 bg-gray-600/70 hover:bg-purple-700 text-gray-300 hover:text-white rounded-full">
                        x
                    </button>
                </div>
                <div className="flex flex-col md:flex-row gap-8 ">
                    <div className="md:w-1/2">
                       <p className="mt-4 text-gray-300">{project.description}</p>
                        <p className="mt-2 text-gray-300">{project.fullDescription}</p>
                        <h3 className="mt-6 text-lg font-semibold text-purple-200">Tech Stack:</h3>
                        <div className="flex flex-wrap gap-2 mt-2"> 
                            {project.techStack.map((tech, index) => (
                                <span key={index} className="px-3 py-1 rounded-full bg-purple-600/20 text-purple-200 border border-purple-500/30">{tech}</span>
                            ))}
                        </div>
                    </div>
                    <div className="md:w-1/2 pt-4">
                        <Image src={project.image} alt={project.title} width={600} height={400} className="rounded-lg object-cover w-full h-auto"/>
                    </div>  
                </div>
                <div className="absolute top-1/2 flex gap-4 -translate-y-1/2 w-11/12 justify-between max-w-4xl">
                    <button onClick={onPrev} className="px-3 py-2 bg-gray-800/50 hover:bg-purple-700 text-white rounded-full -translate-x-full">⇦</button>
                    <button onClick={onNext} className="px-3 py-2 bg-gray-800/50 hover:bg-purple-700 text-white rounded-full -translate-x-full">⇨</button>
                </div>
            </div>
        </div>
    )
}