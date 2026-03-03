"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, ShieldCheck, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden mesh-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-medium text-sm mb-6 border border-slate-200">
                            <ShieldCheck className="w-4 h-4 text-slate-500" />
                            <span>Plataforma em fase beta privada</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[hsl(var(--foreground))] mb-6 leading-[1.1]">
                            O <span style={{ backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent", backgroundImage: "linear-gradient(to right, hsl(32, 95%, 54%), hsl(24, 95%, 58%))" }}>copiloto inteligente</span> do teu sistema solar.
                        </h1>

                        <p className="text-xl md:text-2xl text-[hsl(var(--muted-foreground))] mb-4 max-w-3xl mx-auto leading-relaxed">
                            Otimiza produção, bateria e carregamento com base em dados reais — com controlo total.
                        </p>

                        <p className="text-base font-medium text-slate-500 mb-8">
                            A maioria das casas com solar perde dinheiro por decisões mal temporizadas.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto text-lg px-8 h-14 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                                onClick={() => document.getElementById("acesso-antecipado")?.scrollIntoView({ behavior: "smooth" })}
                            >
                                Pedir acesso antecipado
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto text-lg px-8 h-14 rounded-full border-2 hover:bg-[hsl(var(--muted))]/50 transition-all duration-300"
                                onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
                            >
                                Ver como funciona
                            </Button>
                        </div>

                        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-600">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-slate-700">
                                    <ShieldCheck className="w-3 h-3" />
                                </div>
                                Modo Só Recomendações
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-slate-700">
                                    <Zap className="w-3 h-3" />
                                </div>
                                Explicação das decisões
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-slate-700">
                                    <Settings className="w-3 h-3" />
                                </div>
                                Controlo total
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
