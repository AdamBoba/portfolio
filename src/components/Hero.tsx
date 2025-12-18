
import { motion, Variants } from 'framer-motion';

const Hero = () => {
    const letterVariant: Variants = {
        hidden: { y: 20, opacity: 0, filter: "blur(10px)" },
        visible: {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeInOut" }
        }
    };

    const containerVariant = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.2
            }
        }
    };

    const name = "Adam Boba".split("");

    return (
        <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden bg-zinc-950">
            <div className="absolute inset-0 z-0">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-zinc-950 to-zinc-950"
                ></motion.div>
            </div>

            <div className="z-10 text-center px-4 mix-blend-difference">
                <motion.h1
                    variants={containerVariant}
                    initial="hidden"
                    animate="visible"
                    className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase mb-6 flex justify-center"
                >
                    {name.map((char, index) => (
                        <motion.span key={index} variants={letterVariant} className={char === " " ? "w-4 md:w-8" : ""}>
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm md:text-lg tracking-[0.3em] font-light text-zinc-300 uppercase"
                >
                    <span>Director</span>
                    <span className="hidden md:inline w-1 h-1 bg-zinc-500 rounded-full"></span>
                    <span>Filmmaker</span>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-zinc-500 animate-pulse"
            >
                Scroll to Explore
            </motion.div>
        </section>
    );
};

export default Hero;
