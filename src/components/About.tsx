
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 bg-zinc-950">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-sm md:text-base text-zinc-500 uppercase tracking-widest mb-8">About</h2>

                    <p className="text-2xl md:text-4xl font-light leading-relaxed mb-12 text-zinc-100">
                        I craft visual stories that resonate. With a background in both direction and cinematography, I bring a unified vision to every project, focusing on raw emotion and cinematic precision.
                    </p>

                    <div className="grid md:grid-cols-2 gap-12 text-zinc-400 font-light">
                        <div>
                            <p className="mb-4">
                                Based in [City, Country], working worldwide. Specialized in commercial, music video, and narrative formats.
                            </p>
                        </div>
                        <div>
                            <p>
                                My approach is minimalist yet impactful, stripping away the unnecessary to reveal the core of the story.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
