"use client";

import { motion } from "framer-motion";
import { BatteryWarning, Car, SunDim } from "lucide-react";

export function Problem() {
    const problems = [
        {
            icon: Car,
            title: "Carregas o carro elétrico na hora errada",
            description: "Ligar o EV à noite em tarifas altas ou quando não há sol desperdiça imenso dinheiro sem necessidade.",
            color: "text-rose-500",
            bg: "bg-rose-50"
        },
        {
            icon: BatteryWarning,
            title: "A bateria é mal gerida",
            description: "A bateria descarrega-se completamente quando a energia está barata, e depois não tens carga quando o preço sobe.",
            color: "text-amber-500",
            bg: "bg-amber-50"
        },
        {
            icon: SunDim,
            title: "Desperdiças o teu excedente",
            description: "Produzes muita energia a meio do dia, mas em vez de a aproveitares para aquecer água ou carregar o carro, vendes ao desbarato.",
            color: "text-blue-500",
            bg: "bg-blue-50"
        }
    ];

    return (
        <section id="problema" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">A maioria dos sistemas solares não é verdadeiramente inteligente.</h2>
                    <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                        Mostram gráficos. Não tomam decisões.
                    </p>
                    <p className="text-[hsl(var(--muted-foreground))] mt-2">
                        O verdadeiro desafio é o timing e a coordenação entre todos os teus equipamentos.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((prob, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="bg-[hsl(var(--muted))]/30 border border-[hsl(var(--border))]/50 rounded-3xl p-8 hover:shadow-xl hover:border-[hsl(var(--border))] transition-all duration-300"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${prob.bg} ${prob.color} flex items-center justify-center mb-6 shadow-sm`}>
                                <prob.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{prob.title}</h3>
                            <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">{prob.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
