import { motion } from 'framer-motion';
import { config } from '@/config';
import { ClipboardList, Stethoscope, Smile } from 'lucide-react';

export function Roadmap() {
    const { roadmap } = config.dynamicContent;
    const icons = [ClipboardList, Stethoscope, Smile];

    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
                        Tu camino hacia una <span className="text-primary">sonrisa perfecta</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-0" />

                    {roadmap.map((item, index) => {
                        const Icon = icons[index] || ClipboardList;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="relative z-10 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center"
                            >
                                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg shadow-primary/20">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}