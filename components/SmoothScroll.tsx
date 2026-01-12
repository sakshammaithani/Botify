'use client';

import { useEffect, ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function SmoothScroll({ children }: { children: ReactNode }) {
    const { scrollYProgress } = useScroll();
    const smoothScrollY = useSpring(scrollYProgress, {
        damping: 15,
        mass: 0.27,
        stiffness: 55,
        restDelta: 0.001,
    });

    // Smooth scroll for anchor links
    useEffect(() => {
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLAnchorElement;
            if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
                e.preventDefault();
                const id = target.getAttribute('href');
                const element = document.querySelector(id!);
                if (element) {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });
                }
            }
        };

        document.addEventListener('click', handleAnchorClick);
        return () => document.removeEventListener('click', handleAnchorClick);
    }, []);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 z-50 origin-left"
                style={{ scaleX: smoothScrollY }}
            />
            {children}
        </>
    );
}
