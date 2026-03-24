// ============================================================
// CONFIG.TS — DENTAL SUNSET
// ============================================================

export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
            m2Built?: string;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "DENTAL SUNSET",
        slogan: "Tu Sonrisa, Nuestro Compromiso",
        logo: "DENTAL SUNSET",
        trade: "Clínica Dental Especializada",
    },

    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    bookingUrl: "#contact",
    paymentLink: "",
    googleMapsReviewUrl: "",

    dynamicContent: {
        city: "Cabo San Lucas",
        localAnchor: "Calle Kukulkán plaza GARA",
        stats: {
            projectsDone: 3500,
            experienceYears: 15,
            happyClients: 3400,
            m2Built: "100%"
        },
        specialization: {
            title: "Ortodoncia y Estética",
            pain: "Inseguridad al sonreír",
            ego: "Sonrisa Perfecta",
            hook: "Tu sonrisa merece brillar tanto como el sol"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico Digital",
                desc: "Evaluación completa con escáner intraoral y radiografía para identificar tus necesidades exactas."
            },
            {
                step: "02",
                title: "Plan Personalizado",
                desc: "El Dr. Benito y el Dr. César diseñan tu estrategia de tratamiento enfocada en estética y función."
            },
            {
                step: "03",
                title: "Nueva Sonrisa",
                desc: "Ejecución del tratamiento con tecnología sin dolor y resultados garantizados."
            }
        ],
        pricing: {
            basic: "Consulta General",
            comprehensive: "Tratamiento de Ortodoncia",
            retainer: "Diseño de Sonrisa Completo"
        }
    },

    services: [
        {
            id: "01",
            icon: "Smile",
            title: "Diseño de Sonrisa",
            problem: "¿Dientes manchados o desgastados?",
            agitation: "Una sonrisa apagada puede afectar tu confianza en momentos importantes.",
            solve: "Carillas y blanqueamiento para una estética impecable.",
            price: "pricing.retainer"
        },
        {
            id: "02",
            icon: "Braces",
            title: "Ortodoncia",
            problem: "¿Dientes desalineados?",
            agitation: "La mala mordida puede causar dolores de cabeza y desgaste dental prematuro.",
            solve: "Brackets estéticos y alineadores invisibles.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "Sparkles",
            title: "Limpiezas Profundas",
            problem: "¿Mal aliento o encías sangrantes?",
            agitation: "La acumulación de sarro es la principal causa de pérdida dental a largo plazo.",
            solve: "Profilaxis con ultrasonido sin dolor.",
            price: "pricing.basic"
        },
        {
            id: "04",
            icon: "Crown",
            title: "Prótesis e Implantes",
            problem: "¿Piezas dentales faltantes?",
            agitation: "Los espacios vacíos afectan tu capacidad de comer y la estructura de tu rostro.",
            solve: "Restauración completa de la funcionalidad y estética.",
            price: "pricing.retainer"
        }
    ],

    testimonials: [
        {
            name: "cruz sc",
            role: "Paciente Ortodoncia",
            text: "Excelente atención, muy profesionales los doctores. Las instalaciones están impecables y el trato es de primera.",
            tags: ["Profesionalismo", "Limpieza"]
        },
        {
            name: "Jhaila MPR",
            role: "Paciente Diseño Sonrisa",
            text: "Me encantó el resultado de mi tratamiento. El Dr. Benito es muy detallista y amable. 100% recomendados.",
            tags: ["Resultados", "Amabilidad"]
        },
        {
            name: "M. ELENA H.B.",
            role: "Paciente General",
            text: "La mejor clínica dental en Cabo. Me quitaron el miedo al dentista con su paciencia y tecnología.",
            tags: ["Confianza", "Sin Dolor"]
        }
    ],

    demoUser: {
        name: "Dr. Benito",
        email: "contacto@dentalsunset.com",
        whatsapp: "526241324179"
    },

    features: {
        showGallery: true,
        showProducts: false,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },

    gallery: [
        {
            title: "Ortodoncia Estética",
            category: "Ortodoncia",
            image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Blanqueamiento Láser",
            category: "Estética",
            image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Instalaciones",
            category: "Clínica",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Atención Infantil",
            category: "Odontopediatría",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop"
        }
    ],

    products: []
};