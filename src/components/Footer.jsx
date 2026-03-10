import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#112a1e] text-white/80 pt-20">

            {/* CTA Banner */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="bg-mg-green border border-white/10 rounded-3xl p-12 text-center relative overflow-hidden"
                >
                    {/* Subtle Glow Background */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-[40%] h-[40%] bg-white/5 rounded-full blur-[80px]"></div>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-6 relative z-10">
                        Ready to trade <span className="text-mg-orange italic">without</span> borders?
                    </h2>
                    <p className="text-lg font-light text-white/70 max-w-2xl mx-auto mb-10 relative z-10">
                        Join verified producers and buyers from Spain, India and across Europe. No more intermediaries. Just transparent, direct trade.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                        <button className="w-full sm:w-auto bg-mg-orange text-white px-8 py-4 rounded-full font-medium shadow-lg shadow-orange-500/30 hover:bg-orange-600 transition-colors">
                            Start Free Registration
                        </button>
                        <button className="w-full sm:w-auto bg-transparent border border-white/30 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors">
                            Chat with Sales
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Footer Links */}
            <div className="border-t border-white/10 pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

                    <div className="col-span-1 lg:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-mg-orange">
                                <Leaf size={16} />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-serif font-bold text-xl leading-tight text-white">Mercado</span>
                                <span className="text-[10px] font-sans text-white/60 tracking-widest font-semibold uppercase leading-none">Global</span>
                            </div>
                        </div>
                        <p className="font-light text-sm text-white/60 mb-8 max-w-xs">
                            A decentralized B2B marketplace bridging the agricultural gap between the Indian subcontinent and European buyers.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-6 uppercase tracking-wider text-xs">Marketplace</h4>
                        <ul className="space-y-4 text-sm font-light text-white/60">
                            <li><a href="#" className="hover:text-white transition-colors">Browse Products</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Trade Corridor</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Producer Directory</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Verified Buyers</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-6 uppercase tracking-wider text-xs">Company</h4>
                        <ul className="space-y-4 text-sm font-light text-white/60">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Press Room</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-6 uppercase tracking-wider text-xs">Resources</h4>
                        <ul className="space-y-4 text-sm font-light text-white/60">
                            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Platform Status</a></li>
                        </ul>
                    </div>

                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 text-xs text-white/40 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p>&copy; {(new Date().getFullYear())} MercadoGlobal. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-white">Cookies</a>
                        <a href="#" className="hover:text-white">Security</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
