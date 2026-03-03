"use client";

import { Sun } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    <div className="md:col-span-6 lg:col-span-5">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(32,95%,54%)] to-orange-400 flex items-center justify-center text-white shadow-sm">
                                <Sun className="w-5 h-5" />
                            </div>
                            <span style={{ fontFamily: "var(--font-display)" }} className="font-bold text-2xl text-slate-900 tracking-tight">SolarPilot</span>
                        </div>
                        <p className="text-slate-500 text-lg leading-relaxed max-w-sm mb-6">
                            Sistema inteligente de otimização energética baseado em dados. Projeto independente desenvolvido em Portugal.
                        </p>
                    </div>

                    <div className="md:col-span-3 lg:col-span-3 lg:col-start-8">
                        <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Produto</h3>
                        <ul className="space-y-4">
                            <li><button onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })} className="text-slate-500 hover:text-[hsl(32,95%,54%)] transition-colors">Como Funciona</button></li>
                            <li><button onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })} className="text-slate-500 hover:text-[hsl(32,95%,54%)] transition-colors">Perguntas Frequentes</button></li>
                        </ul>
                    </div>

                    <div className="md:col-span-3 lg:col-span-2">
                        <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Legal & Contacto</h3>
                        <ul className="space-y-4">
                            <li><a href="mailto:contacto@solarpilot.pt" className="text-slate-500 hover:text-[hsl(32,95%,54%)] transition-colors">contacto@solarpilot.pt</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-[hsl(32,95%,54%)] transition-colors">Privacidade</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
                    <p>&copy; {new Date().getFullYear()} SolarPilot. Todos os direitos reservados.</p>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200">
                            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Fase Beta Privada</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

