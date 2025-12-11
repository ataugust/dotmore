import React from 'react';
import { motion } from 'framer-motion';

// A helper component for the icons
const ContactIcon = ({ path }) => (
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-700 mb-6">
        <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
        </svg>
    </div>
);

const contactDetails = [
    {
        iconPath: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", // Location marker
        title: "Our Office",
        detail: "123 Business Bay, Dubai, UAE"
    },
    {
        iconPath: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", // Phone
        title: "Call Us",
        detail: "+971 4 123 4567",
        href: "tel:+97141234567"
    },
    {
        iconPath: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", // Mail
        title: "Email Us",
        detail: "hello@dotmore.ae",
        href: "mailto:hello@dotmore.ae"
    }
];

const Contact = () => {
    return (
        <section id="contact" className="bg-gray-800 py-20 text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Contact Us
                    </motion.h2>
                    <motion.p
                        className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        We're here to help. Reach out to us through any of the channels below.
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {contactDetails.map((item, index) => (
                        <motion.div
                            key={index}
                            className="bg-gray-900 p-8 rounded-xl text-center flex flex-col items-center"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <ContactIcon path={item.iconPath} />
                            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                            <a href={item.href || '#'} className="text-gray-400 hover:text-cyan-400 transition-colors">
                                {item.detail}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;

