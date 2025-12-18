
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { Play } from 'lucide-react';

const Work = () => {
    return (
        <section id="work" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-sm md:text-base text-zinc-500 uppercase tracking-widest mb-4">Selected Work</h2>
                    <div className="h-px w-24 bg-zinc-800"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-video overflow-hidden bg-zinc-900 mb-6">
                                <img
                                    src={project.imageUrl}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                        <Play className="w-6 h-6 text-white fill-white" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-baseline mb-2">
                                <h3 className="text-xl md:text-2xl font-medium text-white group-hover:text-zinc-300 transition-colors">{project.title}</h3>
                                <span className="text-xs uppercase tracking-widest text-zinc-500">{project.category}</span>
                            </div>
                            <p className="text-zinc-400 text-sm font-light w-11/12">{project.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
