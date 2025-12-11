import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Images for the background carousel
const carouselImages = [
    "/download.jpg", 
    "/Heisenberg.jpg",
    "/Ragnar.jpg",
];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval); // Cleanup interval on component unmount
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.5,
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    };

    return (
        <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
            {/* Background Image Carousel */}
            <AnimatePresence>
                <motion.img
                    key={currentIndex}
                    src={carouselImages[currentIndex]}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 w-full h-full object-cover z-0"

                />
            </AnimatePresence>
            
            {/* Dark Overlay for Readability */}
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            {/* Hero Content */}
            <motion.div
                className="container mx-auto px-6 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1
                    variants={itemVariants}
                    className="text-4xl md:text-6xl font-bold leading-tight mb-4"
                >
                    <span className="text-cyan-400">Professional Cleaning </span> that Leaves a <span className="text-cyan-400">Lasting Impression </span>
                </motion.h1>
                <motion.p
                    variants={itemVariants}
                    className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8"
                >
                    From routine office cleaning to deep home sanitization, we deliver spotless results with eco-safe methods and flexible scheduling across Dubai.
                </motion.p>
                <motion.div
                    variants={itemVariants}
                    className="flex justify-center items-center gap-4 flex-wrap"
                >
                    <a
                        href="#portfolio"
                        className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 inline-block"
                    >
                        View Our Work
                    </a>
                    <a
                        href="#contact"
                        className="bg-transparent border-2 border-gray-400 hover:bg-gray-700 hover:border-gray-700 text-gray-300 font-bold py-3 px-8 rounded-full text-lg transition-colors inline-block"
                    >
                        Contact Now
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;

