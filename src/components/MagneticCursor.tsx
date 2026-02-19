import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticCursorProps {
    children: React.ReactNode;
}

export const MagneticCursor: React.FC<MagneticCursorProps> = ({ children }) => {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    
    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);
    
    const springConfig = { damping: 25, stiffness: 200 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Hide default cursor
        document.body.style.cursor = 'none';

        const handleMouseMove = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseEnter = (e: Event) => {
            const target = e.target as HTMLElement;
            if (target.matches('a, button, [role="button"], .btn-primary-luxury, .btn-secondary-luxury')) {
                setIsHovering(true);
            }
        };

        const handleMouseLeave = () => {
            setIsHovering(false);
        };

        // Add event listeners to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, [role="button"], .btn-primary-luxury, .btn-secondary-luxury');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            document.body.style.cursor = '';
            window.removeEventListener('mousemove', handleMouseMove);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, [cursorX, cursorY, isVisible]);

    return (
        <>
            {children}
            <motion.div
                className="fixed pointer-events-none z-[9999]"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    scale: isHovering ? 1.2 : 1,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{
                    type: 'spring',
                    damping: 25,
                    stiffness: 200,
                }}
            >
                <div
                    className={`rounded-full transition-all duration-300 ${
                        isHovering
                            ? 'w-8 h-8 bg-direction-red/30 border-2 border-direction-red/50 shadow-lg shadow-direction-red/20'
                            : 'w-6 h-6 bg-studio-black/10 border border-studio-black/20'
                    }`}
                />
            </motion.div>
        </>
    );
};
