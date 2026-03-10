import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Menu } from 'lucide-react';

const Navbar = () => {
    const navLinks = ['Marketplace', 'Trade Corridor', 'Producers', 'About', 'Pricing'];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <div className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 rounded-full bg-mg-green flex items-center justify-center text-white">
                            <Leaf size={16} />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-serif font-bold text-xl leading-tight text-mg-green">Mercado</span>
                            <span className="text-[10px] font-sans text-mg-green tracking-widest font-semibold uppercase leading-none">Global</span>
                        </div>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase().replace(' ', '-')}`}
                                className="text-sm font-medium text-gray-600 hover:text-mg-green transition-colors"
                            >
                                {link}
                            </a>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <button className="text-sm font-medium text-gray-700 hover:text-mg-green px-4 py-2 border border-gray-200 rounded-full transition-all">
                            Log In
                        </button>
                        <button className="text-sm font-medium bg-mg-orange text-white px-5 py-2 rounded-full hover:bg-orange-600 transition-colors shadow-sm">
                            Post Requirement
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden flex items-center">
                        <button className="text-gray-700">
                            <Menu size={24} />
                        </button>
                    </div>

                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
