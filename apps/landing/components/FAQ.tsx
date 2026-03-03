"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
    const faqs = [
        {
            q: "Isto é 100% automático?",
            a: "Depende de ti. Podes usar o SolarPilot apenas para receber recomendações (Modo Observação ou Assistido) e aprovares no telemóvel, ou dar-lhe permissão total para agir em background (Modo Autónomo)."
        },
        {
            q: "Funciona com a minha marca de painéis?",
            a: "Nesta fase Beta estamos a expandir integrações de forma gradual. Atualmente suportamos as marcas mais comuns (Huawei, Fronius, Victron, SMA). Ao inscreveres-te, avaliaremos a compatibilidade técnica do teu inversor para garantir segurança total."
        },
        {
            q: "Preciso de instalar algum hardware (fios, caixas)?",
            a: "Não! O SolarPilot Cloud liga-se via software (APIs das marcas) aos teus equipamentos. No futuro teremos uma opção de hardware (Edge) para os utilizadores mais hard-core."
        },
        {
            q: "É seguro? Podem danificar as minhas baterias?",
            a: "A segurança é a nossa prioridade #1. O motor de decisão atua sempre dentro das restrições (ex: nunca descarregar a bateria abaixo de 15%, limitar número de ciclos diários) que defines no sistema. O SolarPilot nunca ultrapassa os teus limites e inclui múltiplas camadas de salvaguardas."
        },
        {
            q: "Os meus equipamentos estão protegidos?",
            a: "Sim. O SolarPilot nunca ultrapassa limites definidos pelo utilizador e inclui salvaguardas técnicas para garantir a integridade de todos os equipamentos do sistema."
        },
        {
            q: "Quanto custa o SolarPilot?",
            a: "Durante a fase Beta de acesso antecipado o sistema será 100% gratuito. Quando lançarmos a versão final, teremos um modelo de subscrição mensal cujo valor será inferior à poupança que o sistema te gera."
        }
    ];

    return (
        <section id="faq" className="py-24 bg-slate-50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, i) => (
                        <AccordionItem
                            key={i}
                            value={`item-${i}`}
                            className="bg-white border border-[hsl(var(--border))] rounded-2xl px-6"
                        >
                            <AccordionTrigger className="text-left font-bold text-lg hover:no-underline py-6">
                                {faq.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-[hsl(var(--muted-foreground))] text-base leading-relaxed pb-6">
                                {faq.a}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
