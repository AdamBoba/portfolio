
import { motion } from 'framer-motion';
import { Mail, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-zinc-950 border-t border-zinc-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-sm md:text-base text-zinc-500 uppercase tracking-widest mb-8">Get In Touch</h2>

                    <a
                        href="mailto:contact@adamboba.com"
                        className="text-4xl md:text-6xl lg:text-7xl font-bold hover:text-zinc-400 transition-colors tracking-tight inline-block mb-16"
                    >
                        contact@adamboba.com
                    </a>

                    <div className="flex justify-center gap-12">
                        <a href="#" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase tracking-widest text-sm group">
                            <Instagram className="w-5 h-5" />
                            <span>Instagram</span>
                            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 group-hover:translate-y-0" />
                        </a>
                        <a href="#" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase tracking-widest text-sm group">
                            <Linkedin className="w-5 h-5" />
                            <span>LinkedIn</span>
                            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 group-hover:translate-y-0" />
                        </a>
                        <a href="#" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase tracking-widest text-sm group">
                            <Mail className="w-5 h-5" />
                            <span>Email</span>
                            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 group-hover:translate-y-0" />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
