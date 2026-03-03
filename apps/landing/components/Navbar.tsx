"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "O Problema", href: "#problema" },
        { name: "Como funciona", href: "#como-funciona" },
        { name: "Modos", href: "#modos" },
        { name: "Cloud vs Edge", href: "#edge" },
        { name: "FAQ", href: "#faq" },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md border-b shadow-sm py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(32,95%,54%)] to-orange-400 flex items-center justify-center shadow-lg text-white">
                            <Sun className="w-6 h-6" />
                        </div>
                        <span style={{ fontFamily: "var(--font-display)" }} className="font-bold text-xl tracking-tight">SolarPilot</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <Button
                            className="rounded-full px-6 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                            onClick={() => document.getElementById("acesso-antecipado")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            Acesso Antecipado
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-[hsl(var(--foreground))]"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white border-b shadow-lg py-4 px-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-[hsl(var(--foreground))] py-2 border-b border-[hsl(var(--border))]/50"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button
                        className="w-full mt-2 rounded-full"
                        onClick={() => {
                            setMobileMenuOpen(false);
                            document.getElementById("acesso-antecipado")?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Acesso Antecipado
                    </Button>
                </div>
            )}
        </nav>
    );
}
