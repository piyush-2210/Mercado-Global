import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, Search, Handshake, Truck } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Register & Add Profile',
        desc: 'Create an account and complete your KYC profile. Securely upload business credentials and get verified by our team in 24 hours.',
        icon: <ClipboardCheck size={28} className="text-mg-green" />,
        color: 'bg-green-50'
    },
    {
        id: 2,
        title: 'List or Browse Products',
        desc: 'Producers can instantly list available inventory. Buyers can set up specific requirements and set filters for required sourcing.',
        icon: <Search size={28} className="text-mg-orange" />,
        color: 'bg-orange-50'
    },
    {
        id: 3,
        title: 'Match & Verify',
        desc: 'Our proprietary algorithm connects buyers and sellers based on volume, quality specs, and certifications. Secure communication.',
        icon: <Handshake size={28} className="text-blue-600" />,
        color: 'bg-blue-50'
    },
    {
        id: 4,
        title: 'Trade Setup',
        desc: 'Finalize your deal with standardized contracts. Track the shipment, payments, and verify documents securely on the platform.',
        icon: <Truck size={28} className="text-indigo-600" />,
        color: 'bg-indigo-50'
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <p className="text-mg-orange font-semibold tracking-widest uppercase text-sm mb-4">Simple Process</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-6">
                        How It <span className="text-mg-green italic">Works</span>
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        From registration to contract in four simple steps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

                    {/* Connecting Line */}
                    <div className="hidden lg:block absolute top-[45px] left-[10%] w-[80%] h-[2px] bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-xl transition-all hover:-translate-y-2 group"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform ${step.color}`}>
                                {step.icon}
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-sm font-bold text-gray-300 w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center">
                                    {step.id}
                                </span>
                                <h3 className="font-serif text-xl font-medium text-gray-900 leading-tight">
                                    {step.title}
                                </h3>
                            </div>

                            <p className="text-gray-500 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
