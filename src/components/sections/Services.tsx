import { motion } from "framer-motion";
import { config } from "@/config";
import { Smile, Sparkles, Crown } from "lucide-react";

// Map icons string to components
const iconMap: Record<string, any> = {
    "Smile": Smile,
    "Braces": Smile, // Fallback or specific icon
    "Sparkles": Sparkles,
    "Crown": Crown
};

export function Services() {
    const { services } = config;

    return (
        <section id="services" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 block">Tratamientos Integrales</span>
                    <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                        Cuidamos cada detalle de tu <span className="text-primary">salud bucal</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => {
                        const Icon = iconMap[service.icon] || Smile;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-accent-soft/50 rounded-3xl p-8 hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 group"
                            >
                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                    <Icon size={32} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    {service.agitation}
                                </p>
                                <p className="text-primary font-medium text-sm flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                    {service.solve}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}