import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!isMobileMenuOpen);
    };

    const menuVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } }
    };

    const menuItemVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <header className="bg-gray-900/80 text-gray-100 backdrop-blur-sm sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center relative">
                <a href="#" className="text-2xl font-bold text-cyan-400">DotMore.</a>
                
                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center  space-x-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <li><a href="#services" className="hover:text-cyan-400 transition-colors">Home</a></li>
                    <li><a href="#services" className="hover:text-cyan-400 transition-colors">Our Services</a></li>
                    <li><a href="#portfolio" className="hover:text-cyan-400 transition-colors">Works</a></li>
                    <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                </ul>
                <a href="#contact" className="hidden md:block bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105">
                    FAQ's
                </a>
                
                {/* Mobile Menu Button */}
                <button onClick={toggleMobileMenu} className="md:hidden text-white z-50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                    </svg>
                </button>
            </nav>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div 
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={menuVariants}
                        className="md:hidden absolute top-full left-0 w-full bg-gray-900 shadow-lg"
                    >
                        <ul className="flex flex-col items-center space-y-6 py-8">
                            <motion.li variants={menuItemVariants}><a href="#services" onClick={toggleMobileMenu} className="hover:text-cyan-400 transition-colors text-lg">Services</a></motion.li>
                            <motion.li variants={menuItemVariants}><a href="#portfolio" onClick={toggleMobileMenu} className="hover:text-cyan-400 transition-colors text-lg">Work</a></motion.li>
                            <motion.li variants={menuItemVariants}><a href="#contact" onClick={toggleMobileMenu} className="hover:text-cyan-400 transition-colors text-lg">Contact</a></motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;

