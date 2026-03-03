"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Features() {
    const points = [
        "Transparência total: explica sempre o porquê de cada decisão.",
        "Otimização simultânea de solar, bateria, veículo e tarifas.",
        "Respeito absoluto pelas regras e limites que definires.",
        "Ação 100% invisível em background a maximizar a tua poupança."
    ];

    return (
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
            {/* Decorative gradient orb */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[hsl(32,95%,54%)]/20 rounded-full blur-[100px] opacity-50 translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                            Um motor diferente.
                        </h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-lg">
                            O SolarPilot toma decisões transparentes e configuráveis, 100% focadas em maximizar a tua poupança.
                        </p>

                        <div className="space-y-6">
                            {points.map((point, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-[hsl(32,95%,54%)] shrink-0 mt-0.5" />
                                    <span className="text-slate-300 text-lg leading-relaxed">{point}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="glass-card bg-slate-800/50 border-slate-700 p-8 rounded-3xl relative z-10" style={{ background: "rgba(30,41,59,0.5)", border: "1px solid rgb(51,65,85)" }}>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-[hsl(32,95%,54%)]/20 flex items-center justify-center">
                                    <span className="text-2xl">🤖</span>
                                </div>
                                <div>
                                    <h4 className="font-bold">Log do Motor Algorítmico</h4>
                                    <p className="text-sm text-slate-400">Última execução: há 2 mins</p>
                                </div>
                            </div>
                            <div className="bg-slate-900 rounded-xl p-5 border border-slate-700 shadow-inner">
                                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                                    &ldquo;Decidi <strong className="text-white">vender o excedente</strong> agora em vez de armazenar, porque o preço na rede está a 0.15€/kWh (pico do dia) e prevejo sol abundante para recarregar a bateria amanhã de manhã.&rdquo;
                                </p>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-slate-800 rounded text-xs font-medium text-green-400 border border-slate-700">Ação Tomada</span>
                                    <span className="px-2 py-1 bg-slate-800 rounded text-xs font-medium text-slate-400 border border-slate-700">Modo Autónomo</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -inset-4 border border-slate-700 rounded-[2.5rem] -z-10 bg-slate-800/20" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
