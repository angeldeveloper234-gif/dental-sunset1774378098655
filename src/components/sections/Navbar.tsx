import { motion } from "framer-motion";
import { Menu, X, Smile } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { branding } = config;

    const links = [
        { href: "/", label: "Inicio" },
        { href: "/about", label: "Nosotros" },
        { href: "/services", label: "Tratamientos" },
        { href: "/contact", label: "Contacto" },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-primary/10 shadow-sm">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-full">
                        <Smile size={24} className="text-primary" />
                    </div>
                    <span className="text-xl font-display font-bold tracking-wide text-primary uppercase">
                        {branding.logo}
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`text-sm font-sans font-medium transition-colors ${isActive(link.href) ? "text-primary" : "text-gray-500 hover:text-primary"}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link to="/contact">
                        <Button
                            className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 shadow-lg shadow-primary/20"
                        >
                            Agendar Cita
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-gray-700"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white border-b border-gray-100 shadow-xl"
                >
                    <div className="flex flex-col p-6 gap-4">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className={`text-base font-sans font-medium ${isActive(link.href) ? "text-primary" : "text-gray-600"}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link to="/contact">
                            <Button
                                className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl mt-4"
                                onClick={() => setIsOpen(false)}
                            >
                                Agendar Cita
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}