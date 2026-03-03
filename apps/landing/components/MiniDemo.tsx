"use client";

import { motion } from "framer-motion";
import { ArrowRightLeft, Zap, Battery, CarFront } from "lucide-react";

export function MiniDemo() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="dark-glass-card rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden"
                >
                    {/* subtle mesh bg */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[hsl(32,95%,54%)] via-slate-900 to-slate-900 z-0 pointer-events-none" />

                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                                Decisões em tempo real.
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
                                O algoritmo analisa constantemente o mercado e a tua casa para encontrar o momento perfeito para cada ação energética.
                            </p>

                            <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-600 mb-4 flex items-center gap-4 shadow-lg">
                                <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)] animate-pulse" />
                                <div>
                                    <div className="text-sm font-medium text-slate-300">Status do Motor</div>
                                    <div className="font-bold text-white text-lg tracking-tight">Otimização Ativa (Modo Autónomo)</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {/* Event 1 */}
                            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/50 flex gap-4 items-center hover:bg-slate-800 transition-colors">
                                <div className="w-12 h-12 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center shrink-0">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-sm">14:05</span>
                                        <span className="text-xs text-slate-300 font-medium px-2 py-0.5 bg-slate-700 rounded">Pico Solar</span>
                                    </div>
                                    <div className="text-slate-400 text-sm flex items-center gap-2">
                                        Excedente solar <ArrowRightLeft className="w-3 h-3 text-slate-500" /> <span className="text-white font-medium">Carregar veículo</span>
                                    </div>
                                </div>
                            </div>

                            {/* Event 2 */}
                            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/50 flex gap-4 items-center hover:bg-slate-800 transition-colors">
                                <div className="w-12 h-12 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center shrink-0">
                                    <Battery className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-sm">20:30</span>
                                        <span className="text-xs text-slate-300 font-medium px-2 py-0.5 bg-slate-700 rounded">Tarifa Elevada</span>
                                    </div>
                                    <div className="text-slate-300 text-sm flex items-center gap-2">
                                        Evitar rede <ArrowRightLeft className="w-3 h-3 text-slate-500" /> <span className="text-white font-medium">Usar bateria</span>
                                    </div>
                                </div>
                            </div>

                            {/* Event 3 */}
                            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/50 flex gap-4 items-center opacity-70">
                                <div className="w-12 h-12 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center shrink-0">
                                    <CarFront className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-sm">02:00</span>
                                        <span className="text-xs text-slate-300 font-medium px-2 py-0.5 bg-slate-700 rounded">Bi-horária Vazio</span>
                                    </div>
                                    <div className="text-slate-300 text-sm flex items-center gap-2">
                                        Rede barata <ArrowRightLeft className="w-3 h-3 text-slate-500" /> <span className="text-white font-medium">Carregar Bateria</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
