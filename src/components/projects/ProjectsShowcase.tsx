import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from './data';

const ProjectsShowcase: React.FC = () => {
    const [showMobile, setShowMobile] = useState(false);

    return (
        <section className="relative bg-gray-50 py-10 md:py-20">
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent z-10" />

            <div className="container mx-auto px-4">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        className="mb-20 last:mb-0"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bg-white rounded-2xl border border-purple/15 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                            <div className="relative w-full h-[40vh] md:h-[60vh] flex flex-col md:flex-row items-center justify-center gap-2 md:gap-8 p-2 md:p-8 bg-gray-900">
                                <motion.div 
                                    className={`relative ${
                                        showMobile 
                                            ? 'hidden md:block md:w-1/2 lg:w-1/3' 
                                             : 'w-full md:w-2/3'
                                    } h-full transition-all duration-500 ease-in-out ${
                                        !showMobile && 'md:max-w-3xl'
                                    }`}
                                >
                                    <img
                                        src={project.imageUrl}
                                        alt={`${project.title} desktop view`}
                                        className={`w-full h-full object-contain md:object-contain rounded-lg shadow-lg ${
                                            showMobile ? 'hidden md:block' : ''
                                        }`}
                                    />
                                </motion.div>
                                
                                <motion.div 
                                    className={`absolute inset-0 md:relative md:inset-auto ${
                                        showMobile 
                                            ? 'block md:w-1/2 lg:w-1/3 h-full' 
                                            : 'hidden'
                                    } transition-all duration-500 ease-in-out overflow-hidden`}
                                >
                                    {showMobile && (
                                        <img
                                            src={project.mobileImageUrl}
                                            alt={`${project.title} mobile view`}
                                            className="w-full h-full object-contain md:object-contain rounded-lg shadow-lg"
                                        />
                                    )}
                                </motion.div>

                                <button
                                    onClick={() => setShowMobile(!showMobile)}
                                    className="absolute bottom-2 md:bottom-4 right-2 md:right-4 px-3.5 md:px-5 py-1.5 md:py-2 
                                    bg-white/15 backdrop-blur-md text-white border border-white/20 rounded-full text-xs md:text-sm font-medium
                                    hover:bg-white/25 transition-all duration-300 shadow-sm"
                                >
                                    {showMobile ? 'Hide Mobile' : 'Show Mobile'}
                                </button>
                            </div>

                            <div className="p-5 md:p-8">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 md:mb-4 gap-1 md:gap-2">
                                    <h2 className="text-xl md:text-3xl font-bold font-fraunces-slab text-purple">
                                        {project.title}
                                    </h2>
                                    <span className="text-xs md:text-sm text-gray-500 font-work-sans">
                                        {project.date}
                                    </span>
                                </div>
                                
                                {project.subtitle && (
                                    <p className="text-base md:text-lg text-gray-600 font-work-sans mb-3 md:mb-4">
                                        {project.subtitle}
                                    </p>
                                )}
                                
                                <p className="text-sm md:text-base text-gray-700 font-work-sans leading-relaxed mb-4 md:mb-6">
                                    {project.description}
                                </p>

                                {project.technologies && project.technologies.length > 0 && (
                                    <div className="mb-5 md:mb-6">
                                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                                            {project.technologies.map((tech, idx) => (
                                                <span 
                                                    key={idx}
                                                    className="px-3 py-1 bg-purple/10 text-purple border border-purple/20 
                                                    rounded-full text-xs md:text-sm font-semibold"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {project.websiteUrl && (
                                    <a 
                                        href={project.websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center px-6 py-2.5 
                                        text-xs md:text-sm font-semibold rounded-full text-white 
                                        bg-purple hover:bg-lightpurple shadow-md 
                                        transition duration-300 ease-in-out transform hover:scale-105"
                                    >
                                        Visit Website →
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10" />
        </section>
    );
};

export default ProjectsShowcase;

