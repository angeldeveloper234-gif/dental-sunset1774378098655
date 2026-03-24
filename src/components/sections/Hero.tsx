import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

interface HeroProps {
    dynamic_city?: string;
    pain_point_headline?: string;
}

export function Hero({ dynamic_city, pain_point_headline }: HeroProps) {
    const { dynamicContent } = config;
    const { city: configCity, localAnchor } = dynamicContent;
    const displayCity = dynamic_city || configCity;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-accent-soft/30">
            {/* Clean Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1538108149393-cebb47cdf504?q=80&w=2000&auto=format&fit=crop"
                    alt="Clínica Dental"
                    className="w-full h-full object-cover opacity-10 mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                            <Star size={14} fill="currentColor" />
                            <span className="text-xs font-bold uppercase tracking-wider">Especialistas en Ortodoncia</span>
                        </div>

                        <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] mb-6">
                            {pain_point_headline || "Tu sonrisa merece brillar tanto como el sol de"} <span className="text-primary">{displayCity}</span>
                        </h1>

                        <p className="text-lg text-gray-600 font-sans leading-relaxed mb-8 max-w-lg">
                            Atención cálida y profesional por el Dr. Benito y el Dr. César. Tecnología de vanguardia para tratamientos sin dolor.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                size="lg"
                                className="bg-primary text-white hover:bg-primary/90 rounded-xl px-8 h-14 text-base font-semibold shadow-lg shadow-primary/25"
                                onClick={() => window.location.href = '#contact'}
                            >
                                Agenda tu Cita
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <div className="flex items-center gap-3 px-4 py-2 text-gray-500 text-sm font-medium">
                                <MapPin className="text-secondary" size={18} />
                                {localAnchor}, {displayCity}
                            </div>
                        </div>
                    </motion.div>

                    {/* Image Block */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 aspect-[4/5]">
                            <img 
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" 
                                alt="Doctor sonriendo" 
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-6 m-6 rounded-2xl shadow-lg">
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-100 p-3 rounded-full text-green-600">
                                        <Star fill="currentColor" size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">4.9/5 Estrellas</p>
                                        <p className="text-sm text-gray-500">Basado en 1,200+ pacientes</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}