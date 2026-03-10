import React from 'react';
import { motion } from 'framer-motion';

const Corridor = () => {
    return (
        <section id="trade-corridor" className="py-24 bg-mg-green text-white relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-mg-lightgreen rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <p className="text-mg-orange font-semibold tracking-widest uppercase text-sm mb-4">Real-Time Stats</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">
                        The Spain - India <span className="text-mg-orange">Trade Corridor</span>
                    </h2>
                    <p className="text-white/80 max-w-2xl text-lg font-light">
                        Actively matching supply from the Indian subcontinent with demand across Spain and Europe.
                    </p>
                </motion.div>

                <div className="relative flex flex-col lg:flex-row items-stretch justify-between gap-0 mt-8">

                    {/* India Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 pb-24 lg:pb-8 lg:pr-24"
                    >
                        <div className="text-white/40 font-mono text-sm mb-4">IN</div>
                        <h3 className="text-3xl font-serif text-white mb-4">India</h3>
                        <p className="text-white/70 font-light mb-8">
                            Export hubs in MP, Maharashtra, and Punjab. Offering premium quality spices, grains, and organic produce.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['Turmeric', 'Basmati Rice', 'Spices', 'Saffron', 'Garlic', 'Castor Seeds', 'Onion'].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:bg-white/10 transition-colors cursor-default">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Center Connector */}
                    <div className="flex items-center justify-center z-20 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 -my-16 lg:my-0 relative">
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: 'spring', stiffness: 100, delay: 0.4 }}
                            className="bg-mg-orange text-white w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-2xl shadow-orange-500/30 border-8 border-mg-green relative z-30"
                        >
                            <span className="text-3xl font-serif font-semibold leading-none mb-1 text-center">18</span>
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-center leading-tight px-2">Active Corridors</span>
                        </motion.div>
                    </div>

                    {/* Spain Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 bg-[#152e22] border border-white/10 rounded-3xl p-8 pt-24 lg:pt-8 lg:pl-24"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-3xl font-serif text-white">España & Europe</h3>
                            <div className="text-white/40 font-mono text-sm">ES</div>
                        </div>
                        <p className="text-white/70 font-light mb-8">
                            Buyers and distributors in Andalusia, Valencia, and Catalonia seeking verifiable, high-quality agricultural imports.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['Avocado', 'Olive Oil', 'Almonds', 'Citrus', 'Gourmet Produce', 'Saffron'].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-black/20 border border-white/5 rounded-full text-sm font-medium hover:bg-black/40 transition-colors cursor-default">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
};

export default Corridor;
