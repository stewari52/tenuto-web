import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import { TextureOverlay, DepthShadow } from './components/TextureOverlay';
import { RevealOnScroll } from './components/RevealOnScroll';
import { MagneticCursor } from './components/MagneticCursor';

// --- Animation Variants - Luxury Refined ---
const luxuryEase = [0.16, 1, 0.3, 1];

const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.8, ease: luxuryEase }
    }
};

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: luxuryEase }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3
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
        <MagneticCursor>
            <div className="bg-canvas-white text-studio-black min-h-screen font-sans overflow-x-hidden relative">
                <TextureOverlay />
                <Navigation />
                <Hero />
                <CoreTension />
                <WhatWeDo />
                <HowItWorks />
                <WhoItsFor />
                <Differentiation />
                <Proof />
                <ServiceStructure />
                <EmotionalOutcome />
                <FinalCTA />
                <Footer />
            </div>
        </MagneticCursor>
    );
};

// --- Components ---

const Navigation = () => (
    <nav className="fixed top-0 left-0 w-full px-6 md:px-12 py-6 z-50 bg-canvas-white/90 backdrop-blur-md border-b border-studio-black/8 depth-1">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">
            <span className="font-sans text-xl font-semibold tracking-tight">Tenuto</span>
            <span className="font-mono text-xs tracking-wider uppercase text-studio-black/50 hidden md:block">Private Mentorship Studio</span>
        </div>
    </nav>
);

const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = "", id }) => (
    <section id={id} className={`relative ${className}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            {children}
        </div>
    </section>
);

const Hero = () => {
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 800], [0, 200]);


    return (
        <section className="min-h-screen flex items-center justify-center bg-canvas-white pt-24 relative overflow-hidden">
            {/* Subtle background parallax */}
            <motion.div
                style={{ y: heroY }}
                className="absolute inset-0 opacity-[0.02]"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-studio-black/5 to-transparent" />
            </motion.div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10">
                <div className="grid grid-cols-12 gap-6">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="col-span-12 md:col-start-2 md:col-span-6"
                    >
                        <motion.h1
                            variants={fadeIn}
                            className="text-5xl md:text-7xl lg:text-[5rem] font-sans font-bold leading-[1.05] text-studio-black mb-8 tracking-[-0.02em]"
                        >
                            Finish the song.<br />Keep your voice.
                        </motion.h1>

                        <motion.p
                            variants={fadeIn}
                            className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-12 leading-[1.4] tracking-[-0.01em]"
                        >
                            Continuous mentorship from first idea to final master. Your vision stays primary.
                        </motion.p>

                        <motion.div
                            variants={fadeIn}
                            className="space-y-6 text-lg md:text-xl font-sans font-normal text-studio-black/70 leading-[1.7] max-w-[65ch] mb-12"
                        >
                            <p>
                                Independent musicians have never had more access to tools, distribution, and information. And yet, promising songs still stall out half-finished. Tracks that do get completed often come back unrecognizable—polished by someone else's hand, stripped of the thing that made them worth making.
                            </p>
                            <p>
                                We stay in the work alongside you. Offering real feedback, hard-won perspective, and the kind of challenge that makes songs better without making them someone else's. We don't teach from a distance. We don't take over. We show up, consistently, as a creative partner whose only job is to help you finish what you started and mean every note of it.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={fadeIn}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <motion.button
                                whileHover={{ scale: 1.02, y: -1 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-primary-luxury"
                            >
                                Start here.
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.01, y: -1 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-secondary-luxury"
                            >
                                See how it works.
                            </motion.button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1, duration: 1, ease: luxuryEase }}
                        className="col-span-12 md:col-span-5 md:col-start-8 mt-12 md:mt-0"
                    >
                        <DepthShadow level={2}>
                            <div className="aspect-[4/3] bg-studio-black/5 border border-studio-black/10 overflow-hidden">
                                {/* Placeholder for documentary-style DAW image */}
                                <div className="w-full h-full flex items-center justify-center text-studio-black/20 font-mono text-sm">
                                    [Documentary photo: DAW interface, hand adjusting parameter]
                                </div>
                            </div>
                        </DepthShadow>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const CoreTension = () => {
    const ref = useRef(null);


    return (
        <Section className="py-32 md:py-40 bg-canvas-white relative">
            <div ref={ref} className="max-w-4xl mx-auto text-center">
                <RevealOnScroll delay={0}>
                    <h2 className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight">
                        Why songs stall.
                    </h2>
                </RevealOnScroll>

                <RevealOnScroll delay={0.15}>
                    <p className="text-xl md:text-2xl font-sans font-medium text-studio-black/70 mb-12">
                        The industry still operates on a broken binary.
                    </p>
                </RevealOnScroll>

                <RevealOnScroll delay={0.3}>
                    <div className="space-y-6 text-lg font-sans font-normal text-studio-black/70 leading-[1.7] max-w-[70ch] mx-auto mb-16">
                        <p>
                            Figure it out alone, or hand it over. Courses teach concepts but don't finish songs. Producers finish songs but impose their own taste. Freelancers parachute in and parachute out. The artist is left either isolated or overridden—rarely both supported and in control.
                        </p>
                        <p>
                            You have the tools. You have the vision. What you don't have is someone who stays present through the entire process, offering perspective when you need it without taking over when you don't.
                        </p>
                        <p className="font-medium text-studio-black">
                            This binary is a lie. Professional guidance and creative autonomy aren't opposites. They're the same thing, done right.
                        </p>
                    </div>
                </RevealOnScroll>

                <RevealOnScroll delay={0.6}>
                    <div className="grid grid-cols-2 gap-px bg-studio-black/10">
                        <DepthShadow level={1}>
                            <div className="aspect-[4/3] bg-studio-black/5 p-8 flex items-center justify-center text-studio-black/20 font-mono text-xs">
                                [Unfinished projects]
                            </div>
                        </DepthShadow>
                        <DepthShadow level={1}>
                            <div className="aspect-[4/3] bg-studio-black/5 p-8 flex items-center justify-center text-studio-black/20 font-mono text-xs">
                                [Finished timeline]
                            </div>
                        </DepthShadow>
                    </div>
                </RevealOnScroll>
            </div>
        </Section>
    );
};

const WhatWeDo = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="grid grid-cols-12 gap-6">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight"
                    >
                        Not a course. Not a producer. Continuous partnership.
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-12"
                    >
                        We stay in the work alongside you from first idea to final master.
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="space-y-6 text-lg font-sans font-normal text-studio-black/70 leading-[1.7] mb-16"
                    >
                        <p>
                            This is mentorship as partnership. One trusted presence through the entire creative process. Real-time feedback when you're stuck. Hard-won perspective when you need it. The kind of challenge that makes songs better without making them someone else's.
                        </p>
                        <p>
                            We don't teach from a distance. We don't take over. We show up, consistently, as a creative partner whose only job is to help you finish what you started and mean every note of it.
                        </p>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-span-10 md:col-start-2 grid grid-cols-1 md:grid-cols-3 gap-8 mt-8"
                >
                    {[
                        {
                            title: "Creative Audit",
                            desc: "We listen to where you are. Understand your vision. Identify what's working and what needs attention."
                        },
                        {
                            title: "Iterative Collaboration",
                            desc: "We provide feedback, suggest directions, challenge assumptions—always with your voice as the fixed point. You make the decisions. We provide the perspective."
                        },
                        {
                            title: "Technical Refinement",
                            desc: "We help you polish the details—mixing, mastering, arrangement—without losing the thing that makes it yours."
                        }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group"
                        >
                            <DepthShadow level={2}>
                                <div className="p-8 bg-canvas-white border border-studio-black/8 hover:border-studio-black/20 transition-all duration-400">
                                    <h3 className="text-xl font-sans font-bold text-studio-black mb-4">{item.title}</h3>
                                    <p className="text-base font-sans font-normal text-studio-black/70 leading-relaxed">{item.desc}</p>
                                </div>
                            </DepthShadow>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

const HowItWorks = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const steps = [
        {
            number: "1",
            title: "Creative Audit",
            desc: "We start by listening. Not to judge, but to understand. What's your vision? What's working? What needs attention? We document your creative boundaries—the things that are non-negotiable—so everything that follows honors your voice."
        },
        {
            number: "2",
            title: "Boundary Definition",
            desc: "Before we begin, we're explicit about scope. What are we working on? What decisions stay yours? What's the timeline? This clarity prevents confusion and ensures you maintain control throughout."
        },
        {
            number: "3",
            title: "Iterative Collaboration",
            desc: "This is where the work happens. You create. We provide feedback. You revise. We challenge. You decide. We support. The rhythm is continuous—not weekly check-ins, but ongoing presence as you need it."
        },
        {
            number: "4",
            title: "Technical Refinement",
            desc: "As the song takes shape, we help you polish the details. Mixing decisions. Arrangement choices. Production elements. All guided by your vision, refined with professional perspective."
        },
        {
            number: "5",
            title: "Release Readiness",
            desc: "We help you know when it's done. Not perfect—done. We ensure nothing crucial is missing. We validate that the song sounds like you, only better. Then we step back. You own it. You release it. It's yours."
        }
    ];

    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="grid grid-cols-12 gap-6">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight"
                    >
                        A structured flow, not a rigid process.
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-6"
                    >
                        Five phases that adapt to your work, not the other way around.
                    </motion.p>

                    <motion.p
                        variants={fadeInUp}
                        className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]"
                    >
                        Every song is different. Every artist is different. But the path from idea to release follows a similar arc. We've structured our approach around that arc—providing clarity and momentum at each stage without forcing your work into a template.
                    </motion.p>
                </motion.div>

                {/* Process Diagram Placeholder */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="col-span-12 md:col-start-2 md:col-span-10 mb-16"
                >
                    <DepthShadow level={2}>
                        <div className="h-32 bg-studio-black/5 border border-studio-black/10 flex items-center justify-center text-studio-black/20 font-mono text-sm">
                            [Process Diagram: 5 connected nodes, horizontal flow]
                        </div>
                    </DepthShadow>
                </motion.div>

                {/* Step Descriptions */}
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-10 space-y-10"
                >
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group"
                        >
                            <DepthShadow level={1}>
                                <div className="p-8 bg-canvas-white border-l-2 border-studio-black/8 hover:border-direction-red transition-all duration-400">
                                    <div className="flex items-start gap-4">
                                        <span className="text-2xl font-sans font-bold text-studio-black">{step.number}.</span>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-sans font-bold text-studio-black mb-3">{step.title}</h3>
                                            <p className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]">{step.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            </DepthShadow>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

const WhoItsFor = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const personas = [
        {
            title: "The Perfectionist",
            desc: "You have a folder of unfinished projects. Each one is almost there, but something's missing. You can't identify it yourself, and you're afraid that asking for help means compromising your vision. You need someone who respects your standards while helping you cross the finish line."
        },
        {
            title: "The Self-Taught",
            desc: "You've learned everything yourself. Your ideas are strong, but your execution sometimes falls short. You know what professional quality sounds like, but you can't quite get there on your own. You need someone who bridges the gap between your vision and industry-level polish."
        },
        {
            title: "The Prolific",
            desc: "You create constantly, but you lose momentum when decisions pile up. After multiple revisions, you can't tell if something works anymore. You need objective perspective—someone who can say \"this is done\" or \"this needs work\" with clarity you've lost."
        },
        {
            title: "The Evolving",
            desc: "You've built something. Now you want to push beyond it. But experimenting feels risky when you've established a sound. You need guidance from someone who understands both where you've been and where you're trying to go."
        }
    ];

    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="grid grid-cols-12 gap-6">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight"
                    >
                        For artists who value their voice too much to surrender it.
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-6"
                    >
                        You have the vision. You have the skills. You need someone who stays present.
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="space-y-6 text-lg font-sans font-normal text-studio-black/70 leading-[1.7]"
                    >
                        <p>
                            This isn't for everyone. It's for artists who've hit a specific wall: you can create, but you struggle to finish. You can produce, but you lose objectivity. You can write, but you second-guess every decision.
                        </p>
                        <p>
                            You're not looking for a course to teach you what you already know. You're not looking for a producer to take over. You're looking for a partner who understands both the craft and the weight of what you're trying to make.
                        </p>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-10 grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {personas.map((persona, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group"
                        >
                            <DepthShadow level={2}>
                                <div className="space-y-4 p-8 bg-canvas-white border border-studio-black/8 hover:border-studio-black/20 transition-all duration-400">
                                    <div className="aspect-[4/3] bg-studio-black/5 border border-studio-black/10 mb-4 flex items-center justify-center text-studio-black/20 font-mono text-xs group-hover:scale-[1.01] transition-transform duration-400">
                                        [Persona image]
                                    </div>
                                    <h3 className="text-2xl font-sans font-bold text-studio-black">{persona.title}</h3>
                                    <p className="text-base font-sans font-normal text-studio-black/70 leading-relaxed">{persona.desc}</p>
                                </div>
                            </DepthShadow>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

const Differentiation = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const comparisons = [
        {
            title: "Courses",
            desc: "Courses teach concepts. They give you knowledge and skills. But they don't finish your songs. You still have to apply what you learned, alone, when you're stuck. We stay in the work with you—providing guidance as you create, not just teaching you how to create."
        },
        {
            title: "Production Houses",
            desc: "Production houses finish songs. They have the expertise and resources. But they often impose their own taste, steering your vision toward what they think works. We provide the same level of expertise while keeping your vision primary. You make the decisions. We provide the perspective."
        },
        {
            title: "Freelancers",
            desc: "Freelancers can help with specific tasks. Mixing. Mastering. Arrangement. But they parachute in and parachute out. There's no continuity, no one who understands the full arc of your project. We stay present through the entire process—from first idea to final master."
        },
        {
            title: "Feedback Platforms",
            desc: "Feedback platforms offer opinions. You submit a track, get comments, move on. There's no relationship, no context, no one who knows your work over time. We build continuity. We understand your vision, your process, your goals. The feedback you get is informed by that understanding."
        }
    ];

    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="grid grid-cols-12 gap-6">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight"
                    >
                        How this differs from what you've tried.
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-6"
                    >
                        Clear distinctions, calm tone.
                    </motion.p>

                    <motion.p
                        variants={fadeInUp}
                        className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]"
                    >
                        We know you've explored other options. Here's how this is different.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 space-y-12"
                >
                    {comparisons.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="space-y-4 border-t border-studio-black/8 pt-8"
                        >
                            <h3 className="text-2xl font-sans font-bold text-studio-black">{item.title}</h3>
                            <p className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

const Proof = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const proofElements = [
        {
            title: "Mentor Credibility",
            desc: "Our mentors have worked with artists across genres and career stages. They bring hard-won perspective from years in studios, on stages, and in creative partnerships. Not theoretical knowledge—practical experience."
        },
        {
            title: "Process Transparency",
            desc: "We're explicit about how we work. No hidden steps. No vague promises. You know what to expect at each stage, and you maintain control throughout. This transparency builds trust through clarity."
        },
        {
            title: "Creative Boundaries",
            desc: "Before we begin, we document your creative boundaries—the things that are non-negotiable. This isn't just process. It's a commitment. Your vision stays primary. We put that in writing."
        },
        {
            title: "Outcome Focus",
            desc: "Our measure of success is simple: songs that get released, that you're proud of, that sound like you. Not modules completed. Not hours logged. Finished work that belongs to its maker."
        }
    ];

    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="grid grid-cols-12 gap-6">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight"
                    >
                        Why you can trust this.
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-6"
                    >
                        Credibility through process, not promises.
                    </motion.p>

                    <motion.p
                        variants={fadeInUp}
                        className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]"
                    >
                        We know trust is earned, not claimed. Here's how we build it.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-10 grid grid-cols-1 md:grid-cols-4 gap-8"
                >
                    {proofElements.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group"
                        >
                            <DepthShadow level={2}>
                                <div className="space-y-4 p-8 bg-canvas-white border border-studio-black/8 hover:border-studio-black/20 transition-all duration-400">
                                    <div className="aspect-[4/3] bg-studio-black/5 border border-studio-black/10 mb-4 flex items-center justify-center text-studio-black/20 font-mono text-xs group-hover:scale-[1.01] transition-transform duration-400">
                                        [Proof image]
                                    </div>
                                    <h3 className="text-xl font-sans font-bold text-studio-black">{item.title}</h3>
                                    <p className="text-base font-sans font-normal text-studio-black/70 leading-relaxed">{item.desc}</p>
                                </div>
                            </DepthShadow>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

const ServiceStructure = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const structureElements = [
        {
            title: "Engagement Model",
            desc: "We work with a limited number of artists at a time. This ensures each project gets the attention it deserves. When you're ready to start, we begin with a creative audit to understand your vision and establish boundaries."
        },
        {
            title: "Commitment Expectation",
            desc: "This isn't a one-time session or a fixed-term program. It's continuous partnership through your project—from first idea to final master. The timeline adapts to your work, not the other way around."
        },
        {
            title: "Scope Boundaries",
            desc: "We're explicit about what's included and what stays yours. Creative decisions remain yours. Technical guidance comes from us. Mixing and mastering support is included, but you maintain final approval on every choice."
        },
        {
            title: "Creative Control Assurances",
            desc: "Your vision is the fixed point. Everything we do serves it. We document your creative boundaries at the start, and we honor them throughout. If something doesn't feel right, we stop and recalibrate."
        },
        {
            title: "Confidentiality",
            desc: "Your work stays private. We don't use your music for marketing without permission. We don't share your process publicly. This is a confidential partnership focused on your goals, not our visibility."
        }
    ];

    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="grid grid-cols-12 gap-6">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight"
                    >
                        How engagement works.
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-6"
                    >
                        High-touch, not mass-market.
                    </motion.p>

                    <motion.p
                        variants={fadeInUp}
                        className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]"
                    >
                        This is a partnership, not a product. Here's what that means.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="col-span-12 md:col-start-2 md:col-span-6 space-y-10"
                >
                    {structureElements.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="space-y-4"
                        >
                            <h3 className="text-2xl font-sans font-bold text-studio-black">{item.title}</h3>
                            <p className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7]">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="col-span-12 md:col-span-4 md:col-start-8 mt-8 md:mt-0"
                >
                    <DepthShadow level={2}>
                        <div className="aspect-[4/3] bg-studio-black/5 border border-studio-black/10 flex items-center justify-center text-studio-black/20 font-mono text-xs">
                            [Workspace image]
                        </div>
                    </DepthShadow>
                </motion.div>
            </div>
        </Section>
    );
};

const EmotionalOutcome = () => {
    const ref = useRef(null);


    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="max-w-4xl mx-auto text-center">
                <RevealOnScroll delay={0}>
                    <h2 className="text-4xl md:text-6xl font-sans font-bold text-studio-black mb-6 tracking-tight">
                        What changes when you finish.
                    </h2>
                </RevealOnScroll>

                <RevealOnScroll delay={0.15}>
                    <p className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-12">
                        The after-state, underwritten.
                    </p>
                </RevealOnScroll>

                <RevealOnScroll delay={0.3}>
                    <div className="space-y-6 text-lg font-sans font-normal text-studio-black/70 leading-[1.7] max-w-[70ch] mx-auto mb-16">
                        <p className="font-medium text-studio-black">
                            This isn't about transformation. It's about completion.
                        </p>
                        <p>
                            When you finish a song you're proud of—one that sounds like you, only better—something shifts. Not dramatically. Quietly. You have proof that you can do this. You have a finished piece of work that belongs to you. You have clarity about what works and what doesn't.
                        </p>
                        <p>
                            The relief comes from finally having a partner who understands both the craft and the weight of what you're trying to make. Someone who stays present without taking over. Someone who helps you finish without finishing for you.
                        </p>
                        <p className="font-medium text-studio-black">
                            You own it. You release it. It's yours.
                        </p>
                        <p>
                            The next song becomes easier. Not because you've learned a formula, but because you've proven to yourself that you can finish. That confidence carries forward.
                        </p>
                        <p className="font-medium text-studio-black">
                            This is what we're here for. Not to change you. To help you finish what you started.
                        </p>
                    </div>
                </RevealOnScroll>

                <RevealOnScroll delay={0.8}>
                    <div className="max-w-md mx-auto">
                        <DepthShadow level={2}>
                            <div className="aspect-square bg-studio-black/5 border border-studio-black/10 flex items-center justify-center text-studio-black/20 font-mono text-xs">
                                [Phone with released track]
                            </div>
                        </DepthShadow>
                    </div>
                </RevealOnScroll>
            </div>
        </Section>
    );
};

const FinalCTA = () => {
    const ref = useRef(null);


    return (
        <Section className="py-32 md:py-40 bg-canvas-white">
            <div ref={ref} className="max-w-4xl mx-auto text-center">
                <RevealOnScroll delay={0}>
                    <h2 className="text-5xl md:text-7xl font-sans font-bold text-studio-black mb-6 tracking-tight">
                        Start here.
                    </h2>
                </RevealOnScroll>

                <RevealOnScroll delay={0.15}>
                    <p className="text-xl md:text-2xl font-sans font-medium text-studio-black/80 mb-6">
                        Bring the work. Let's talk about the song.
                    </p>
                </RevealOnScroll>

                <RevealOnScroll delay={0.3}>
                    <p className="text-lg font-sans font-normal text-studio-black/70 leading-[1.7] max-w-[70ch] mx-auto mb-12">
                        If this resonates, we should talk. Not a sales call. A conversation about your project, your vision, and whether this partnership makes sense.
                    </p>
                </RevealOnScroll>

                <RevealOnScroll delay={0.45}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.02, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn-primary-luxury"
                        >
                            Start the conversation.
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.01, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn-secondary-luxury"
                        >
                            See how it works.
                        </motion.button>
                    </div>
                </RevealOnScroll>
            </div>
        </Section>
    );
};

const Footer = () => (
    <footer className="py-12 px-6 md:px-12 border-t border-studio-black/8 bg-canvas-white">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm font-sans text-studio-black/50">
            <div>
                <p>&copy; 2026 Tenuto</p>
                <p className="text-xs mt-1">Private Mentorship Studio</p>
            </div>
            <div className="flex gap-6 text-xs">
                <a href="#" className="hover:text-studio-black transition-colors duration-300">Contact</a>
                <a href="#" className="hover:text-studio-black transition-colors duration-300">Privacy</a>
            </div>
        </div>
    </footer>
);

export default App;
