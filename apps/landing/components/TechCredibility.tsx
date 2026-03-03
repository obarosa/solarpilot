"use client";

import { Cpu, History, Search, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export function TechCredibility() {
    return (
        <section className="py-24 bg-white border-y border-[hsl(var(--border))]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Tecnologia construída para decidir.</h2>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Um motor invisível, desenhado com rigor para garantir máxima eficiência energética com total segurança.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 hover:shadow-lg transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-slate-700">
                            <Cpu className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900">Algoritmos multi-variável</h3>
                        <p className="text-slate-600 leading-relaxed text-lg">Processamento simultâneo de múltiplos fatores críticos para encontrar sempre a melhor configuração em tempo real.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 hover:shadow-lg transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-slate-700">
                            <History className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900">Previsão por padrões</h3>
                        <p className="text-slate-600 leading-relaxed text-lg">Análise histórica inteligente para antecipar com precisão as tuas necessidades de consumo e a produção solar.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 hover:shadow-lg transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-slate-700">
                            <Search className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900">Sistema explicável</h3>
                        <p className="text-slate-600 leading-relaxed text-lg">Ao contrário de soluções "caixa-preta", o motor explica de forma clara, em português, o porquê de cada decisão.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 hover:shadow-lg transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-slate-700">
                            <ShieldAlert className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900">Limites e salvaguardas</h3>
                        <p className="text-slate-600 leading-relaxed text-lg">Respeita rigorosamente as margens de segurança para prolongar a vida útil das baterias e proteger os equipamentos.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
