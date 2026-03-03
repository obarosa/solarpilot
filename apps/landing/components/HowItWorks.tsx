"use client";

import { motion } from "framer-motion";
import { Activity, BrainCircuit, Play } from "lucide-react";

export function HowItWorks() {
    const steps = [
        {
            number: "01",
            icon: Activity,
            title: "Recolhe dados",
            description: "Obtém dados de produção, consumo, bateria e tarifas em tempo real."
        },
        {
            number: "02",
            icon: BrainCircuit,
            title: "Prevê as 24h",
            description: "Prevê as próximas 24h com base em padrões de consumo e condições externas."
        },
        {
            number: "03",
            icon: Play,
            title: "Estratégia ideal",
            description: "Calcula a melhor estratégia energética possível dentro das regras que definires. A IA explica sempre o porquê."
        }
    ];

    return (
        <section id="como-funciona" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Como funciona o SolarPilot?</h2>
                    <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                        Três passos simples para transformar a tua casa numa central inteligente de energia.
                    </p>
                </div>

                <div className="relative">
                    <div className="grid md:grid-cols-3 gap-12 relative z-10">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="relative flex flex-col items-center text-center"
                            >
                                <div className="w-24 h-24 rounded-full bg-white shadow-xl shadow-black/5 border-4 border-slate-50 flex items-center justify-center mb-6 relative group">
                                    <div className="absolute inset-0 rounded-full bg-[hsl(32,95%,54%)]/10 scale-0 group-hover:scale-110 transition-transform duration-300" />
                                    <step.icon className="w-10 h-10 text-[hsl(32,95%,54%)] relative z-10" />
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[hsl(230,84%,54%)] text-white font-bold flex items-center justify-center text-sm shadow-md">
                                        {step.number}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                                <p className="text-[hsl(var(--muted-foreground))]">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
