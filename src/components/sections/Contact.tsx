import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { config } from "@/config";

const schema = z.object({
    name: z.string().min(2, "Requerido"),
    phone: z.string().min(10, "Mínimo 10 dígitos"),
    message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { dynamicContent, demoUser } = config;
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("¡Gracias! Te contactaremos en breve.");
        reset();
    };

    return (
        <section id="contact" className="py-24 bg-primary text-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-4xl font-display font-bold mb-8">Agenda tu visita hoy</h2>
                        <p className="text-blue-100 text-lg mb-12">
                            Estamos listos para atenderte en {dynamicContent.city}. Déjanos tus datos y coordinaremos tu cita.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                    <MapPin className="text-white" />
                                </div>
                                <div>
                                    <p className="font-bold">Ubicación</p>
                                    <p className="text-blue-100">{dynamicContent.localAnchor}, {dynamicContent.city}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                    <Phone className="text-white" />
                                </div>
                                <div>
                                    <p className="font-bold">Llámanos</p>
                                    <p className="text-blue-100">{config.branding.phone || demoUser.whatsapp}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 text-gray-900">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Nombre Completo</label>
                                <input {...register("name")} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none" placeholder="Tu nombre" />
                                {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Teléfono</label>
                                <input {...register("phone")} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none" placeholder="Tu número" />
                                {errors.phone && <span className="text-red-500 text-xs">{errors.phone.message}</span>}
                            </div>
                            <Button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white h-14 rounded-xl font-bold text-lg hover:bg-primary/90">
                                {isSubmitting ? "Enviando..." : "Solicitar Cita"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}