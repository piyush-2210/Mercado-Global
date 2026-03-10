import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Star } from 'lucide-react';

const producers = [
    {
        id: 1,
        name: 'Ananda Spices',
        location: 'Tamil Nadu, India',
        rating: '4.9',
        tags: ['Spices', 'Organic', 'Turmeric'],
        avatarKey: 'A',
        color: 'bg-orange-100 text-orange-600'
    },
    {
        id: 2,
        name: 'Pampana Fresh Produce',
        location: 'Murcia, Spain',
        rating: '4.8',
        tags: ['Citrus', 'Fruits', 'Vegetables'],
        avatarKey: 'P',
        color: 'bg-green-100 text-green-700'
    },
    {
        id: 3,
        name: 'Dal Mir Exports',
        location: 'Punjab, India',
        rating: '5.0',
        tags: ['Grains', 'Rice', 'Wheat'],
        avatarKey: 'D',
        color: 'bg-blue-100 text-blue-700'
    },
    {
        id: 4,
        name: 'El Olivar de Jaén',
        location: 'Andalucía, Spain',
        rating: '4.9',
        tags: ['Olive Oil', 'Almonds', 'Olives'],
        avatarKey: 'E',
        color: 'bg-green-100 text-green-700'
    },
    {
        id: 5,
        name: 'Kashmir Farms',
        location: 'J&K, India',
        rating: '4.7',
        tags: ['Saffron', 'Walnuts', 'Apples'],
        avatarKey: 'K',
        color: 'bg-purple-100 text-purple-700'
    },
    {
        id: 6,
        name: 'Barix Produce Co.',
        location: 'Catalonia, Spain',
        rating: '4.8',
        tags: ['Gourmet', 'Truffles', 'Wine'],
        avatarKey: 'B',
        color: 'bg-red-100 text-red-700'
    }
];

const Producers = () => {
    return (
        <section id="producers" className="py-24 bg-mg-cream">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <p className="text-mg-orange font-semibold tracking-widest uppercase text-sm mb-4">Vetted Suppliers</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-6">
                        Meet the <span className="text-mg-green italic">Producers</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl text-lg">
                        Every producer on our platform undergoes strict verification for quality assurance.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {producers.map((producer, index) => (
                        <motion.div
                            key={producer.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white border border-gray-100 rounded-3xl p-6 flex flex-col hover:border-mg-green/30 transition-all group shadow-sm hover:shadow-md cursor-pointer"
                        >
                            <div className="flex gap-4">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-serif font-bold ${producer.color}`}>
                                    {producer.avatarKey}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-serif text-lg font-medium text-gray-900 group-hover:text-mg-green transition-colors">
                                            {producer.name}
                                        </h3>
                                        <ShieldCheck size={16} className="text-blue-500" />
                                    </div>
                                    <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                                        <MapPin size={14} />
                                        <span>{producer.location}</span>
                                        <span className="mx-1">•</span>
                                        <Star size={14} className="text-orange-400 fill-orange-400" />
                                        <span className="font-medium text-gray-700">{producer.rating}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {producer.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-lg text-xs font-medium text-gray-600">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <a href="#" className="inline-flex items-center gap-2 text-mg-green font-medium hover:text-mg-lightgreen transition-colors">
                        See all producers <span>&rarr;</span>
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Producers;
