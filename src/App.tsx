import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion';
import { Volume2, Mic2, Layers, Disc, Play } from 'lucide-react';
import Lenis from '@studio-freight/lenis';
import { BuilderContent } from './components/BuilderContent';

// --- Global Animation Variants ---
const luxuryEase = [0.16, 1, 0.3, 1]; // "The Luxury Curve"

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, ease: luxuryEase }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};



// --- Main App ---
const App: React.FC = () => {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="bg-tenuto-black text-tenuto-white min-h-screen font-sans selection:bg-tenuto-accent selection:text-tenuto-black overflow-x-hidden relative">
            <div className="texture-overlay fixed inset-0 z-[9999] pointer-events-none opacity-[0.04] mix-blend-overlay"></div>

            <Navigation />
            <Hero />
            <BuilderContent model="home-hero-bottom" />
            <CoreTension />
            <WhatWeDo />
            <BuilderContent model="manifesto-bottom" />
            <HowItWorks />
            <WhoItsFor />
            <Differentiation />
            <Proof />
            <ServiceStructure />
            <EmotionalOutcome />
            <FinalCTA />
            <BuilderContent model="page" />
            <Footer />
        </div>
    );
};

// --- Components ---

const Navigation = () => (
    <nav className="fixed top-0 left-0 w-full px-6 py-6 md:px-12 z-50 flex justify-between items-center backdrop-blur-sm bg-tenuto-black/50 border-b border-tenuto-white/10">
        <a href="#" className="font-serif text-xl tracking-tighter text-tenuto-white hover:opacity-80 transition-opacity">Tenuto.</a>
        <div className="hidden md:flex gap-8 items-center">
            <a href="#process" className="text-xs font-mono uppercase tracking-widest text-tenuto-gray hover:text-tenuto-white transition-colors">Process</a>
            {/* Navigation Fix */}
            <a href="#mentors" className="text-xs font-mono uppercase tracking-widest text-tenuto-gray hover:text-tenuto-white transition-colors">Mentors</a>
            <a href="#apply" className="text-[10px] font-mono uppercase tracking-[0.2em] px-6 py-2 border border-tenuto-white/20 rounded-sm hover:bg-tenuto-white hover:text-tenuto-black transition-all duration-300">Apply</a>
        </div>
    </nav>
);

const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = "", id }) => (
    <section id={id} className={`py-24 md:py-40 px-6 md:px-12 border-b border-tenuto-white/10 relative bg-tenuto-black ${className}`}>
        <div className="max-w-[1400px] mx-auto relative z-10 w-full">
            {children}
        </div>
    </section>
);

// Magnetic Button Component
const MagneticButton: React.FC<{ children: React.ReactNode; primary?: boolean; className?: string }> = ({ children, primary = false, className = "" }) => {
    const ref = useRef<HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        x.set((clientX - centerX) * 0.15); // Magnetic strength
        y.set((clientY - centerY) * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            style={{ x, y }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
        px-8 py-4 text-xs font-mono uppercase tracking-[0.2em] transition-all duration-500 rounded-sm
        ${primary
                    ? 'bg-tenuto-white text-tenuto-black hover:bg-tenuto-accent'
                    : 'border border-tenuto-white/20 text-tenuto-white hover:border-tenuto-white hover:text-tenuto-accent'}
        ${className}
      `}
        >
            {children}
        </motion.button>
    );
};

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 800], [0, 300]); // Parallax
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);

    return (
        <section className="h-[110vh] border-b border-tenuto-white/10 relative overflow-hidden flex items-center justify-center bg-tenuto-black">
            {/* Cinematic Background */}
            <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 select-none">
                {/* Abstract "Studio Glass" Reflection */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-tenuto-black/20 to-tenuto-black z-10"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(230,223,214,0.03),_transparent_70%)] opacity-60"></div>
                <div className="absolute w-full h-full opacity-30">
                    {/* Simple architectural lines using SVG */}
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <line x1="10" y1="0" x2="10" y2="100" stroke="#E7E5E4" strokeWidth="0.05" strokeOpacity="0.05" />
                        <line x1="90" y1="0" x2="90" y2="100" stroke="#E7E5E4" strokeWidth="0.05" strokeOpacity="0.05" />
                        <line x1="0" y1="33" x2="100" y2="33" stroke="#E7E5E4" strokeWidth="0.05" strokeOpacity="0.05" />
                        <line x1="0" y1="66" x2="100" y2="66" stroke="#E7E5E4" strokeWidth="0.05" strokeOpacity="0.05" />
                    </svg>
                </div>
            </motion.div>

            <div className="relative z-20 container mx-auto px-6 md:px-12 flex flex-col justify-end h-full pb-32">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="max-w-5xl"
                >
                    <motion.h1
                        variants={fadeInUp}
                        className="text-6xl md:text-[7rem] lg:text-[8rem] leading-[0.9] font-serif font-light text-tenuto-white mb-16 tracking-tighter"
                    >
                        Finish the record.<br />
                        <span className="italic text-tenuto-white opacity-80">Keep the sound.</span>
                    </motion.h1>

                    <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-12 items-start md:items-end justify-between border-t border-tenuto-white/10 pt-12">
                        <p className="max-w-md text-tenuto-gray font-light text-lg leading-relaxed">
                            Private mentorship for independent artists.<br />
                            Your vision. Our structure.
                        </p>
                        <div className="flex items-center gap-12">
                            <MagneticButton primary>Begin a conversation</MagneticButton>
                            <a href="#process" className="text-xs font-mono uppercase tracking-widest text-tenuto-gray hover:text-tenuto-white transition-colors border-b border-transparent hover:border-tenuto-white pb-1">
                                See how it works
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

const CoreTension = () => {
    return (
        <Section className="bg-tenuto-surface text-tenuto-white py-32 md:py-48">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10%" }}
                    variants={staggerContainer}
                    className="space-y-16"
                >
                    <div className="space-y-6 group">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-tenuto-gray group-hover:text-tenuto-accent transition-colors">Option A: Isolation</h3>
                        <p className="font-serif text-3xl md:text-4xl text-tenuto-white/80 leading-tight">
                            Perspective disappears. Projects stall at 90%.<br />
                            <span className="opacity-40 italic">The folder grows. Nothing ships.</span>
                        </p>
                    </div>
                    <div className="space-y-6 group">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-tenuto-gray group-hover:text-tenuto-accent transition-colors">Option B: Takeover</h3>
                        <p className="font-serif text-3xl md:text-4xl text-tenuto-white/80 leading-tight">
                            Polish gained. Intent lost.<br />
                            <span className="opacity-40 italic">Sound standardized. Artist erased.</span>
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: luxuryEase }}
                    className="lg:pl-12 border-l border-tenuto-white/10 h-full flex flex-col justify-center py-12"
                >
                    <h2 className="text-5xl md:text-7xl font-serif text-tenuto-white mb-8">The choice is <span className="text-tenuto-accent italic">false.</span></h2>
                    <p className="text-xl font-light text-tenuto-gray max-w-md leading-relaxed">
                        The industry forces a trade-off between quality and autonomy. We reject it.
                    </p>
                </motion.div>
            </div>
        </Section>
    );
};

const WhatWeDo = () => {
    return (
        <section className="py-40 md:py-64 px-6 bg-tenuto-white text-tenuto-black relative overflow-hidden">
            <div className="max-w-6xl mx-auto text-center relative z-10">
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: luxuryEase }}
                    className="font-mono text-xs uppercase tracking-[0.3em] mb-12 text-tenuto-accent font-bold"
                >
                    Manifesto
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: luxuryEase }}
                    className="text-6xl md:text-8xl lg:text-[9rem] font-serif leading-[0.85] tracking-tighter mb-16 text-tenuto-black"
                >
                    Guided<br />Autonomy.
                </motion.h2>
                <div className="max-w-3xl mx-auto space-y-12 text-xl md:text-2xl font-light leading-relaxed text-tenuto-black/80">
                    <p>
                        Not a course. Not a production house.<br />
                        We don't sell generalizations or take the mouse from your hand.
                    </p>
                    <p className="font-normal text-tenuto-black">
                        A mentorship studio. We work inside your session files — from first demo to final master. You decide. We translate.
                    </p>
                </div>
            </div>
        </section>
    );
};

const HowItWorks = () => {
    return (
        <Section id="process" className="">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                <div className="lg:col-span-4 sticky top-32 h-fit self-start">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-tenuto-accent block mb-8">Process</span>
                    <h2 className="text-5xl md:text-6xl font-serif text-tenuto-white mb-8">The Architecture <br /> of Completion.</h2>
                </div>

                <div className="lg:col-span-8 space-y-24 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-tenuto-white/10 hidden md:block"></div>

                    {[
                        {
                            step: "01",
                            title: "Creative Audit",
                            desc: "We review intent, references, and current roughs. Together, we define what 'finished' means for this record.",
                            icon: <Disc className="w-6 h-6" />
                        },
                        {
                            step: "02",
                            title: "Structural Definition",
                            desc: "We map the technical and arrangement boundaries that support your vocal and narrative.",
                            icon: <Layers className="w-6 h-6" />
                        },
                        {
                            step: "03",
                            title: "Collaborative Iteration",
                            desc: "You build. We critique. Sound design, vocal chains, and arrangement — reviewed in real-time or async.",
                            icon: <Mic2 className="w-6 h-6" />
                        },
                        {
                            step: "04",
                            title: "Technical Calibration",
                            desc: "Mix and master preparation. We ensure the sonics translate across every system — dynamics intact.",
                            icon: <Volume2 className="w-6 h-6" />
                        }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ margin: "-20%" }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="relative md:pl-12 group"
                        >
                            <div className="hidden md:flex absolute left-0 top-2 -translate-x-1/2 w-3 h-3 bg-tenuto-black border border-tenuto-accent rounded-full z-10 group-hover:scale-150 transition-transform duration-500"></div>
                            <span className="font-mono text-tenuto-accent text-xs mb-4 block">{item.step}</span>
                            <h3 className="text-3xl font-serif text-tenuto-white mb-4 group-hover:translate-x-2 transition-transform duration-500">{item.title}</h3>
                            <p className="text-tenuto-gray text-lg font-light leading-relaxed max-w-md">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

const WhoItsFor = () => {
    return (
        <Section className="bg-tenuto-surface">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-tenuto-white/5">
                <div className="bg-tenuto-surface p-12 md:p-24 border border-tenuto-white/10 hover:bg-tenuto-white/[0.02] transition-colors duration-700 group">
                    <h3 className="font-serif text-3xl md:text-5xl mb-8 group-hover:text-tenuto-accent transition-colors">The Perfectionist</h3>
                    <p className="text-tenuto-gray leading-relaxed font-light mb-8">
                        A hard drive full of "almosts." Your taste is sharp. Your technical execution isn't keeping up.
                    </p>
                    <div className="w-12 h-px bg-tenuto-white/20 group-hover:w-full transition-all duration-700"></div>
                </div>
                <div className="bg-tenuto-surface p-12 md:p-24 border border-tenuto-white/10 hover:bg-tenuto-white/[0.02] transition-colors duration-700 group">
                    <h3 className="font-serif text-3xl md:text-5xl mb-8 group-hover:text-tenuto-accent transition-colors">The Outsider</h3>
                    <p className="text-tenuto-gray leading-relaxed font-light mb-8">
                        You hear the record clearly. The speakers don't agree. You want professional standards without industry politics.
                    </p>
                    <div className="w-12 h-px bg-tenuto-white/20 group-hover:w-full transition-all duration-700"></div>
                </div>
            </div>
        </Section>
    );
};

const Differentiation = () => {
    return (
        <Section className="py-32 md:py-48">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-serif mb-20 text-center">Opinionated <span className="font-serif italic text-tenuto-accent">Support.</span></h2>
                <div className="space-y-px bg-tenuto-white/10">
                    {[
                        { label: "Vs. Courses", desc: "Courses teach rules. We solve problems in your actual session file." },
                        { label: "Vs. Freelancers", desc: "Freelancers execute their taste. We clarify yours." },
                        { label: "Vs. Feedback Platforms", desc: "Crowdsourced opinions create noise. We provide signal grounded in acoustical reality." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ margin: "-10%" }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-8 p-12 bg-tenuto-black hover:bg-tenuto-surface transition-colors duration-500"
                        >
                            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-tenuto-gray pt-2">{item.label}</h4>
                            <p className="md:col-span-2 text-xl font-light text-tenuto-white/90">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

const Proof = () => {
    return (
        <Section id="mentors" className="border-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                <div>
                    <h2 className="text-5xl font-serif mb-12">Engineers who listen.</h2>
                    <p className="text-tenuto-gray text-lg font-light leading-relaxed mb-12">
                        Senior engineers and architects who navigated the major label system and chose independence. No algorithms. Every note of feedback comes from someone who has finished records you've heard.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-tenuto-surface border border-tenuto-white/10 flex items-center justify-center">
                            <Play className="w-4 h-4 fill-tenuto-white" />
                        </div>
                        <span className="font-mono text-xs uppercase tracking-widest text-tenuto-accent">Hear the work</span>
                    </div>
                </div>
                <div className="relative aspect-square md:aspect-[4/5] bg-tenuto-surface border border-tenuto-white/10 p-8 md:p-12 font-mono text-xs overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-t from-tenuto-black via-transparent to-transparent z-10"></div>
                    {/* Fake UI for Feedback */}
                    <div className="space-y-4 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="flex justify-between border-b border-tenuto-white/10 pb-2">
                            <span>PROJECT_ALPHA.LOGICX</span>
                            <span className="text-tenuto-accent">ACTIVE</span>
                        </div>
                        <div className="p-4 bg-tenuto-white/5 border-l-2 border-tenuto-accent">
                            <span className="text-tenuto-accent block mb-2">[01:24] FREQUENCY MASKING</span>
                            <p>The low-mid build up here is masking the vocal transient. Cut 250Hz -3dB Q:2.0.</p>
                        </div>
                        <div className="p-4 bg-tenuto-white/5 border-l-2 border-tenuto-gray">
                            <span className="text-tenuto-gray block mb-2">[02:10] ARRANGEMENT</span>
                            <p>Transition feels abrupt. The reverb tail cuts off before the downbeat. Extend decay by 400ms.</p>
                        </div>
                        <div className="p-4 bg-tenuto-white/5 border-l-2 border-tenuto-accent">
                            <span className="text-tenuto-accent block mb-2">[03:45] DYNAMICS</span>
                            <p>Chorus lift is working now. The saturation on the parallel bus solved the energy dip.</p>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

const ServiceStructure = () => {
    return (
        <Section className="bg-tenuto-white text-tenuto-black py-32 md:py-48">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-serif mb-20 text-center">The Engagement.</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { title: "Application", desc: "Submit the work and the goal." },
                        { title: "The Fit Call", desc: "We determine if this is the right match for your sound." },
                        { title: "The Work", desc: "Bi-weekly sessions. Direct file review. Unrestricted technical guidance." }
                    ].map((item, i) => (
                        <div key={i} className="text-center group">
                            <div className="w-full h-px bg-tenuto-black/10 mb-8 group-hover:bg-tenuto-black transition-colors duration-500"></div>
                            <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                            <p className="font-sans font-light text-tenuto-black/70">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

const EmotionalOutcome = () => {
    return (
        <section className="h-[80vh] flex items-center justify-center bg-tenuto-black relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 50 C 25 50 25 20 50 20 C 75 20 75 80 100 80" stroke="#E7E5E4" fill="none" vectorEffect="non-scaling-stroke" strokeWidth="0.5" />
                </svg>
            </div>
            <div className="relative z-10 text-center max-w-4xl px-6">
                <h2 className="text-5xl md:text-8xl font-serif mb-8 text-tenuto-white/90 tracking-tight">The relief of <span className="text-tenuto-accent italic">done.</span></h2>
                <p className="text-xl font-light text-tenuto-gray max-w-2xl mx-auto leading-relaxed">
                    The master returns. Nothing bothers you. No compromises. The record you intended to make.
                </p>
            </div>
        </section>
    );
};

const FinalCTA = () => {
    return (
        <section id="apply" className="py-40 md:py-64 bg-tenuto-black text-center border-t border-tenuto-white/10">
            <h2 className="text-4xl md:text-5xl font-serif mb-16 text-tenuto-white">Ready to finish?</h2>
            <div className="flex justify-center">
                <MagneticButton primary className="text-sm px-12 py-5">Begin</MagneticButton>
            </div>
            <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.3em] text-tenuto-gray opacity-50">Applications reviewed weekly.</p>
        </section>
    );
};

const Footer = () => (
    <footer className="py-12 px-6 md:px-12 border-t border-tenuto-white/10 flex justify-between items-end text-tenuto-gray text-xs font-mono uppercase tracking-widest">
        <div>
            <p>&copy; 2026 Tenuto Studio</p>
            <p>London / New York / Remote</p>
        </div>
        <div className="flex gap-8">
            <a href="#" className="hover:text-tenuto-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-tenuto-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-tenuto-white transition-colors">Email</a>
        </div>
    </footer>
);

export default App;
