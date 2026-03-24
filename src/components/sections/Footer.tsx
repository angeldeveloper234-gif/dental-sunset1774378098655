import { config } from "@/config";

export function Footer() {
    const { branding } = config;
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-2xl font-display font-bold mb-4">{branding.name}</h2>
                <p className="text-gray-400 text-sm mb-8">{branding.slogan}</p>
                <div className="border-t border-gray-800 pt-8">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} {branding.name}. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}