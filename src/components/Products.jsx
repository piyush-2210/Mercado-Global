import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Image as ImageIcon } from 'lucide-react';

export const products = [
    {
        id: 1,
        title: 'Organic Turmeric Powder',
        type: 'Looking for',
        location: 'Andhra Pradesh, India',
        origin: 'India',
        dest: 'Germany',
        price: '€4.20 / kg',
        image: '/turmeric.png',
        typeColor: 'text-orange-600 bg-orange-100'
    },
    {
        id: 2,
        title: 'Aceite de Oliva Virgen Extra',
        type: 'Available',
        location: 'Jaén, Andalucía, Spain',
        origin: 'Andalucía',
        dest: 'India',
        price: '€6.50 / liter',
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80',
        typeColor: 'text-green-700 bg-green-100'
    },
    {
        id: 3,
        title: 'Premium Basmati Rice',
        type: 'Available',
        location: 'Punjab, India',
        origin: 'Punjab',
        dest: 'Spain',
        price: '€2.10 / kg',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80',
        typeColor: 'text-green-700 bg-green-100'
    },
    {
        id: 4,
        title: 'Kashmiri Saffron - Grade A',
        type: 'Looking for',
        location: 'Hamburg, Germany',
        price: '€12.00 / g',
        image: '/saffron.png',
        typeColor: 'text-orange-600 bg-orange-100'
    },
    {
        id: 5,
        title: 'Hass Avocado Bulk',
        type: 'Available',
        location: 'Málaga, Spain',
        price: '€3.20 / kg',
        image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80',
        typeColor: 'text-green-700 bg-green-100'
    },
    {
        id: 6,
        title: 'Organic Fennel Seeds',
        type: 'Looking for',
        location: 'Gujarat, India',
        price: '€2.40 / kg',
        image: '/fennel.png',
        typeColor: 'text-orange-600 bg-orange-100'
    }
];

const Products = () => {
    return (
        <section id="marketplace" className="py-24 bg-mg-cream">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <p className="text-mg-orange font-semibold tracking-widest uppercase text-sm mb-4">Featured Listings</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-6">
                        Products on the <span className="text-mg-green italic">Marketplace</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl text-lg">
                        Directly from certified producers in India and Spain. No intermediaries. Full traceability.
                    </p>
                </motion.div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
                        >
                            <div className="relative h-56 overflow-hidden bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.typeColor} backdrop-blur-md`}>
                                        {product.type}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="font-serif text-xl font-medium text-gray-900 mb-2">{product.title}</h3>
                                <div className="flex items-center gap-2 text-gray-500 mb-6">
                                    <MapPin size={16} />
                                    <span className="text-sm">{product.location}</span>
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                                    <p className="text-xl font-bold text-gray-900">{product.price}</p>
                                    <button className="text-mg-orange font-medium hover:text-orange-700 px-4 py-2 border border-mg-orange/30 rounded-full hover:bg-orange-50 transition-colors text-sm">
                                        Inquire
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <button className="bg-white border-2 border-mg-green text-mg-green px-8 py-3 rounded-full font-medium hover:bg-mg-green hover:text-white transition-colors">
                        View All Marketplace Listings
                    </button>
                </motion.div>

            </div>
        </section>
    );
};

export default Products;
