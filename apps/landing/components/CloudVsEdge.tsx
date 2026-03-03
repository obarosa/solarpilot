"use client";

import { motion } from "framer-motion";
import { Cloud, Server } from "lucide-react";

export function CloudVsEdge() {
    return (
        <section id="edge" className="py-24 bg-[hsl(var(--muted))]/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">A flexibilidade que precisas</h2>
                    <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                        Não gostamos de obrigar à compra de hardware caro. Começa apenas com software.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-10 rounded-[2rem] border-2 border-[hsl(32,95%,54%)]/20 shadow-xl shadow-[hsl(32,95%,54%)]/5 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 bg-[hsl(32,95%,54%)] text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                            DISPONÍVEL AGORA
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-6">
                            <Cloud className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">SolarPilot Cloud</h3>
                        <p className="text-[hsl(var(--muted-foreground))] mb-6">
                            Começa apenas com software. Sem hardware. Conectamos as tuas contas cloud diretamente via API.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm font-medium">
                            <li className="flex gap-2 items-center">✓ Configuração em 5 minutos</li>
                            <li className="flex gap-2 items-center">✓ Zero custos de instalação</li>
                            <li className="flex gap-2 items-center">✓ Acesso de qualquer lugar</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-10 rounded-[2rem] border border-[hsl(var(--border))] shadow-md opacity-80 relative overflow-hidden hover:opacity-100 transition-all"
                    >
                        <div className="absolute top-0 right-0 bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] text-xs font-bold px-4 py-1.5 rounded-bl-xl border-b border-l border-[hsl(var(--border))]">
                            EM BREVE
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-6">
                            <Server className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">SolarPilot Edge</h3>
                        <p className="text-[hsl(var(--muted-foreground))] mb-6">
                            Dispositivo de hardware opcional (em desenvolvimento). Automação avançada, controlo local e maior independência da cloud.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm font-medium">
                            <li className="flex gap-2 items-center">✓ Controlo 100% local (funciona sem net)</li>
                            <li className="flex gap-2 items-center">✓ Privacidade máxima dos dados</li>
                            <li className="flex gap-2 items-center">✓ Latência na ordem dos milissegundos</li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
