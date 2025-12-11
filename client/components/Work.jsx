import React from 'react';
import { motion } from 'framer-motion';

const portfolioData = [
    {
        image: "/download.jpg",
        title: "Corporate Office Cleaning",
        category: "Commercial"
    },
    {
        image: "/Heisenberg.jpg",
        title: "Luxury Villa Sanitization",
        category: "Residential"
    },
    {
        image: "/Ragnar.jpg",
        title: "Retail Storefront Shine",
        category: "Commercial"
    },
    {
        image: "/Ragnar.jpg",
        title: "Post-Construction Cleanup",
        category: "Specialized"
    },
    {
        image: "/Heisenberg.jpg",
        title: "Apartment Deep Clean",
        category: "Residential"
    },
    {
        image: "/download.jpg",
        title: "Event Venue Preparation",
        category: "Specialized"
    }
];

const Portfolio = () => {
    return (
        <section id="portfolio" className="bg-gray-900 py-20 text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2 
                        className="text-4xl md:text-5xl font-bold"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Our Work
                    </motion.h2>
                    <motion.p 
                        className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        A glimpse into the quality and dedication we bring to every project.
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioData.map((project, index) => (
                        <motion.div 
                            key={index}
                            className="group relative overflow-hidden rounded-xl"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-end p-6 transition-opacity duration-500 opacity-0 group-hover:opacity-100">
                                <h3 className="text-2xl font-bold">{project.title}</h3>
                                <p className="text-cyan-400">{project.category}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;

