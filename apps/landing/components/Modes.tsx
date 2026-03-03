"use client";

import { motion } from "framer-motion";
import { Eye, BellDot, ZapIcon } from "lucide-react";

export function Modes() {
    const modes = [
        {
            icon: Eye,
            title: "Modo Observação",
            badge: "Iniciantes",
            desc: "O sistema apenas recolhe dados e mostra num dashboard o que estaria a fazer e quanto estarias a poupar. Nenhuma ação é tomada.",
            features: ["Análise passiva", "Relatórios de simulação"]
        },
        {
            icon: BellDot,
            title: "Modo Assistido",
            badge: "Popular",
            desc: "Quando o sistema encontra uma oportunidade de poupança (ex: ligar a bomba de calor agora), envia-te uma notificação a pedir aprovação.",
            features: ["Sugestões proativas", "Aprovação em 1 clique"]
        },
        {
            icon: ZapIcon,
            title: "Modo Autónomo",
            badge: "Avançado",
            desc: "Executa automaticamente todas as otimizações no background. Inclui proteções e limites configuráveis por ti.",
            features: ["Zero preocupações", "Limites de segurança"]
        }
    ];

    return (
        <section id="modos" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16 md:flex justify-between items-end">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">No banco do condutor, sempre.</h2>
                        <p className="text-lg text-[hsl(var(--muted-foreground))]">
                            Tu defines os limites. O SolarPilot executa dentro dessas regras.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {modes.map((mode, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="group flex flex-col p-8 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:shadow-2xl hover:shadow-[hsl(32,95%,54%)]/5 hover:border-[hsl(32,95%,54%)]/20 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 rounded-2xl bg-[hsl(var(--muted))] group-hover:bg-[hsl(32,95%,54%)]/10 group-hover:text-[hsl(32,95%,54%)] transition-colors">
                                    <mode.icon className="w-8 h-8" />
                                </div>
                                <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-[hsl(230,84%,54%)]/10 text-[hsl(230,84%,54%)]">
                                    {mode.badge}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">{mode.title}</h3>
                            <p className="text-[hsl(var(--muted-foreground))] mb-8 flex-grow">{mode.desc}</p>
                            <ul className="space-y-2">
                                {mode.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm font-medium">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[hsl(32,95%,54%)] mr-2" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
