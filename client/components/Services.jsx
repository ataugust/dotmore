import React from 'react';
import { motion } from 'framer-motion';

// Example SVG icon component. You can replace these with more specific icons later.
const ServiceIcon = ({ path }) => (
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-700 mb-6">
        <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
        </svg>
    </div>
);

const servicesData = [
    {
        iconPath: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z", // House icon
        title: "Residential Cleaning",
        description: "Comprehensive cleaning for homes, apartments, and villas, ensuring a healthy and spotless living space."
    },
    {
        iconPath: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1", // Building icon
        title: "Commercial Cleaning",
        description: "Reliable and efficient cleaning services for offices, retail spaces, and commercial properties."
    },
    {
        iconPath: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11.414 15l-1.414 1.414a1 1 0 01-1.414 0L6.293 14.121a1 1 0 010-1.414L8.586 10.414a1 1 0 011.414 0L12.293 12.707a1 1 0 010 1.414L10 16.414", // Sparkles icon
        title: "Deep Cleaning & Sanitization",
        description: "Intensive cleaning and disinfection services to eliminate germs and allergens for a healthier environment."
    }
];

const Services = () => {
    return (
        <section id="services" className="bg-gray-800 py-20 text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2 
                        className="text-4xl md:text-5xl font-bold"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Our Services
                    </motion.h2>
                    <motion.p 
                        className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        We offer tailored cleaning solutions designed to meet your specific needs, ensuring a pristine environment every time.
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {servicesData.map((service, index) => (
                        <motion.div 
                            key={index}
                            className="bg-gray-900 transition-all transform hover:scale-105 p-8 rounded-xl text-center flex flex-col items-center"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <ServiceIcon path={service.iconPath} />
                            <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                            <p className="text-gray-400">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

