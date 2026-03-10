import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronDown, Package } from 'lucide-react';
import { products } from './Products';

const FloatingCard = ({ delay, title, price, origin, dest, type, children }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay, duration: 0.8 }}
        whileHover={{ y: -5 }}
        className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-full max-w-[280px] sm:max-w-sm mx-auto lg:mx-0 mb-4 shadow-lg text-left"
    >
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-full ${type === 'Looking for' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'}`}>
                    <Package size={14} />
                </div>
                <span className="text-white/80 text-xs font-medium uppercase tracking-wider">{type}</span>
            </div>
        </div>
        <div className="flex justify-between items-end mt-3">
            <div>
                <h4 className="text-white font-serif font-medium text-lg">{title}</h4>
                <div className="flex items-center gap-1.5 mt-1 text-white/70 text-sm">
                    <MapPin size={12} />
                    <span>{origin} → {dest}</span>
                </div>
            </div>
            <div className="text-right">
                <span className="text-mg-orange font-semibold text-lg">{price}</span>
            </div>
        </div>
    </motion.div>
);

const Hero = () => {
    return (
        <section className="relative bg-mg-green min-h-[90vh] pt-32 pb-20 overflow-hidden flex flex-col justify-center">
            {/* Background Ornaments */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
            <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-mg-lightgreen rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

                    {/* Left Content */}
                    <div className="lg:w-1/2 text-white">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8">
                                <span className="w-2 h-2 rounded-full bg-mg-orange relative">
                                    <span className="absolute inset-0 rounded-full bg-mg-orange animate-ping opacity-50"></span>
                                </span>
                                <span className="text-sm font-medium tracking-wide">Live Trade Alert: 42 New Orders</span>
                            </div>

                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-serif font-medium leading-[1.1] mb-6 mt-8 sm:mt-0">
                                Where <span className="text-mg-orange italic font-light">Europe</span><br />
                                meets India's<br />
                                harvest.
                            </h1>

                            <p className="text-base sm:text-lg text-white/80 font-light max-w-lg mb-8 sm:mb-10 leading-relaxed">
                                Connect directly with vetted suppliers in Europe and India. Skip the intermediaries, expand your reach, and trade agricultural products transparently.
                            </p>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12 sm:mb-16">
                                <button className="w-full sm:w-auto bg-mg-orange text-white px-8 py-4 rounded-full font-medium hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/30">
                                    Browse Products
                                </button>
                                <button className="w-full sm:w-auto bg-transparent border border-white/30 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all">
                                    Register as Producer
                                </button>
                            </div>

                            {/* Stats */}
                            <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-10 w-full">
                                <div className="text-center sm:text-left">
                                    <h3 className="text-2xl sm:text-3xl font-serif mb-1">420+</h3>
                                    <p className="text-[10px] sm:text-xs text-white/60 uppercase tracking-widest font-semibold">Active Sellers</p>
                                </div>
                                <div className="w-px h-8 sm:h-10 bg-white/20"></div>
                                <div className="text-center sm:text-left">
                                    <h3 className="text-2xl sm:text-3xl font-serif mb-1">12</h3>
                                    <p className="text-[10px] sm:text-xs text-white/60 uppercase tracking-widest font-semibold">Countries</p>
                                </div>
                                <div className="w-px h-8 sm:h-10 bg-white/20"></div>
                                <div className="text-center sm:text-left">
                                    <h3 className="text-2xl sm:text-3xl font-serif mb-1">€2.4M</h3>
                                    <p className="text-[10px] sm:text-xs text-white/60 uppercase tracking-widest font-semibold">Trade Volume</p>
                                </div>
                            </div>

                        </motion.div>
                    </div>

                    {/* Right Content - Floating Cards */}
                    <div className="lg:w-1/2 relative flex justify-center lg:justify-end mt-16 lg:mt-0 w-full">
                        <div className="w-full max-w-sm sm:max-w-md flex flex-col items-center lg:items-end">
                            <FloatingCard
                                delay={0.2}
                                type={products[0].type}
                                title={products[0].title}
                                origin={products[0].origin}
                                dest={products[0].dest}
                                price={products[0].price}
                            />
                            <div className="ml-0 sm:ml-12 lg:-ml-8 self-center lg:self-auto w-full flex justify-center lg:block">
                                <FloatingCard
                                    delay={0.4}
                                    type={products[1].type}
                                    title={products[1].title}
                                    origin={products[1].origin}
                                    dest={products[1].dest}
                                    price={products[1].price}
                                />
                            </div>
                            <FloatingCard
                                delay={0.6}
                                type={products[2].type}
                                title={products[2].title}
                                origin={products[2].origin}
                                dest={products[2].dest}
                                price={products[2].price}
                            />
                        </div>
                    </div>
                </div>

                {/* Search Bar Segment */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-16 lg:mt-20 bg-white rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 max-w-5xl"
                >
                    <div className="flex-1 w-full flex items-center gap-3 px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0">
                        <Search className="text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search for tomatoes, saffron, basmati..."
                            className="w-full bg-transparent border-none focus:outline-none text-gray-700 placeholder-gray-400 font-medium h-12"
                        />
                    </div>

                    <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-4 pt-2 md:pt-0">
                        <div className="flex items-center justify-center w-full sm:w-auto gap-4 px-4 pb-4 sm:pb-0">
                            <button className="flex items-center gap-2 text-gray-600 font-medium text-sm hover:text-mg-green transition-colors">
                                Origin <ChevronDown size={16} />
                            </button>
                            <div className="w-px h-6 bg-gray-200"></div>
                            <button className="flex items-center gap-2 text-gray-600 font-medium text-sm hover:text-mg-green transition-colors">
                                Category <ChevronDown size={16} />
                            </button>
                        </div>
                        <button className="w-full sm:w-auto bg-mg-green text-white px-8 py-3 rounded-xl font-medium hover:bg-mg-lightgreen transition-colors flex items-center justify-center gap-2">
                            <Search size={18} /> Search
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
