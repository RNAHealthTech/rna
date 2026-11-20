import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects, Project } from './data';

const ProjectDetailPage: React.FC = () => {

    useEffect(() => {
        window.scrollTo(0, 0)
        //eslint-disable-next-line
    }, [])


    const { id } = useParams<{ id: string }>();
    const project = projects.find(p => p.id === id) as Project;

    if (!project) {
        return <div>Project not found</div>;
    }



    return (
        <div className="bg-verylight text-zinc-800 min-h-screen font-work-sans">
            <header className="bg-gradient-to-br from-purple via-purple to-purple-dark text-white pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center relative shadow-sm">
                <div className="max-w-4xl mx-auto">
                    <motion.h1
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab mb-4 text-white"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {project.title}
                    </motion.h1>
                    <motion.p
                        className="text-lg sm:text-xl font-work-sans text-white/90 mb-8 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {project.subtitle}
                    </motion.p>
                    {project.websiteUrl && (
                        <motion.a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-white text-purple px-6 py-2.5 rounded-full font-semibold hover:bg-gray-100 shadow-md transition-all text-sm sm:text-base"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            Visit Website →
                        </motion.a>
                    )}
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-purple/10 mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold font-fraunces-slab text-purple mb-4">Project Overview</h2>
                    <p className="text-gray-700 leading-relaxed text-base sm:text-lg">{project.overview}</p>
                </section>

                {project.keyFeatures && (
                    <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-purple/10 mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold font-fraunces-slab text-purple mb-4">Key Features</h2>
                        <ul className="list-disc pl-6 space-y-2 text-gray-700 text-base sm:text-lg">
                            {project.keyFeatures.map((feature, index) => (
                                <li key={index} className="leading-relaxed">{feature}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {project.technologies && (
                    <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-purple/10 mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold font-fraunces-slab text-purple mb-4">Technologies Used</h2>
                        <div className="flex flex-wrap gap-2.5">
                            {project.technologies.map((tech, index) => (
                                <span key={index} className="bg-purple/10 text-purple border border-purple/20 font-semibold px-4 py-1.5 rounded-full text-sm">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {project.results && (
                    <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-purple/10 mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold font-fraunces-slab text-purple mb-4">Results</h2>
                        <ul className="list-disc pl-6 space-y-2 text-gray-700 text-base sm:text-lg">
                            {project.results.map((result, index) => (
                                <li key={index} className="leading-relaxed">{result}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {project.screenshots && (
                    <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-purple/10 mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold font-fraunces-slab text-purple mb-4">Screenshots</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {project.screenshots.map((screenshot, index) => (
                                <img key={index} src={screenshot} alt={`Project screenshot ${index + 1}`} className="w-full h-auto rounded-xl shadow-sm border border-gray-100 object-cover" />
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default ProjectDetailPage;
