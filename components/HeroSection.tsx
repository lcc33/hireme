'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

export default function HeroSection() {
  const portfolioRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!portfolioRef.current) return;

    const link = portfolioRef.current;

    const handleMouseEnter = () => {
      animate(link, {
        scale: [1, 1.15],
        color: ['#a855f7', '#eab308'], // purple → yellow
        rotate: [-3, 3],
        duration: 600,
        easing: 'easeOutElastic(1, .6)',
      });

      // Optional: Animate individual letters for extra flair
      const text = link.textContent || '';
      link.innerHTML = text
        .split('')
        .map((char) => `<span class="letter">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');

      animate('.letter', {
        translateY: [-20, 0],
        opacity: [0, 1],
        duration: 800,
        delay: stagger(30),
        easing: 'easeOutExpo',
      });
    };

    const handleMouseLeave = () => {
      animate(link, {
        scale: 1,
        color: '#a855f7',
        rotate: 0,
        duration: 400,
        easing: 'easeOutQuad',
      });
    };

    link.addEventListener('mouseenter', handleMouseEnter);
    link.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      link.removeEventListener('mouseenter', handleMouseEnter);
      link.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center pt-16 md:pt-20 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[2.8rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl 
                     font-black tracking-tighter mb-6 md:mb-8"
        >
          OKAY, YOU'VE SEEN<br />
          <Link
            ref={portfolioRef}
            href="https://muhammadishaq.xyz"
            target="_blank"
            className="text-purple-500 hover:text-yellow-400 transition-colors inline-block"
          >
            MY PORTFOLIO...
          </Link>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl sm:text-3xl md:text-4xl text-gray-400 mb-10 md:mb-12 
                     max-w-3xl mx-auto leading-tight px-2"
        >
          and you're probably still not fully convinced.<br className="hidden sm:block" />
          Cool. Let's get personal.
        </motion.p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block"
        >
          <a
            href="#reasons"
            className="bg-yellow-400 hover:bg-white text-black px-8 sm:px-10 py-4 sm:py-5 
                       rounded-full text-lg sm:text-xl font-bold transition-all duration-300 
                       shadow-lg shadow-yellow-400/30"
          >
            Learn Why You Need Me →
          </a>
        </motion.div>
      </div>
    </section>
  );
}