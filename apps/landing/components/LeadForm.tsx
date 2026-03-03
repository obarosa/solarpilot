"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
    name: z.string().optional(),
    email: z.string().email({ message: "Insere um email válido." }),
    hasBattery: z.string().min(1, "Obrigatório"),
    hasEV: z.string().min(1, "Obrigatório"),
    tariff: z.string().min(1, "Obrigatório"),
});

type FormValues = z.infer<typeof formSchema>;

export function LeadForm() {
    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { name: "", email: "", hasBattery: "", hasEV: "", tariff: "" },
    });

    const hasBatteryVal = watch("hasBattery");
    const hasEVVal = watch("hasEV");
    const tariffVal = watch("tariff");

    function onSubmit(values: FormValues) {
        setIsLoading(true);
        try {
            const existing = JSON.parse(localStorage.getItem("solarpilot_leads") || "[]");
            existing.push({
                name: values.name,
                email: values.email,
                hasBattery: values.hasBattery === "true",
                hasEV: values.hasEV === "true",
                tariff: values.tariff,
                submittedAt: new Date().toISOString(),
            });
            localStorage.setItem("solarpilot_leads", JSON.stringify(existing));
        } catch (e) {
            console.error("Failed to save lead to localStorage", e);
        }
        setTimeout(() => {
            setIsLoading(false);
            setSubmitted(true);
        }, 800);
    }

    return (
        <section id="acesso-antecipado" className="py-24 bg-white relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-slate-900 rounded-[2.5rem] p-8 md:p-14 text-white shadow-2xl overflow-hidden relative"
                >
                    {/* decorative glow */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[hsl(32,95%,54%)]/20 via-transparent to-transparent opacity-50 z-0" />

                    <div className="relative z-10">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Fase Beta Privada</h2>
                            <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
                                O acesso ao SolarPilot está atualmente limitado. Deixa o teu email para entrares na lista de espera.
                            </p>
                        </div>

                        {submitted ? (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-white/10 rounded-3xl p-10 text-center border border-white/20 backdrop-blur-md"
                            >
                                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Obrigado! Inscrição recebida.</h3>
                                <p className="text-slate-300">
                                    Vamos contactar-te através do email fornecido mal a beta fique disponível para o teu perfil de equipamento.
                                </p>
                            </motion.div>
                        ) : (
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-8 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm"
                            >
                                <div className="grid md:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">Nome (Opcional)</label>
                                        <Input
                                            placeholder="Como te chamas?"
                                            className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 h-12"
                                            style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                            {...register("name")}
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">
                                            Email <span className="text-[hsl(32,95%,54%)]">*</span>
                                        </label>
                                        <Input
                                            placeholder="O teu melhor email"
                                            className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 h-12"
                                            style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                            {...register("email")}
                                        />
                                        {errors.email && (
                                            <p className="text-xs text-red-400">{errors.email.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8 pt-4">
                                    {/* Has Battery */}
                                    <div className="space-y-3">
                                        <label className="text-sm font-medium text-slate-300">Tens bateria solar?</label>
                                        <RadioGroup
                                            value={hasBatteryVal}
                                            onValueChange={(v) => setValue("hasBattery", v)}
                                            className="flex gap-4"
                                        >
                                            <div
                                                className="flex items-center space-x-3 bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex-1 cursor-pointer hover:border-slate-500 transition-colors"
                                                style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                                onClick={() => setValue("hasBattery", "true")}
                                            >
                                                <RadioGroupItem value="true" />
                                                <label className="font-normal text-white cursor-pointer w-full">Sim</label>
                                            </div>
                                            <div
                                                className="flex items-center space-x-3 bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex-1 cursor-pointer hover:border-slate-500 transition-colors"
                                                style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                                onClick={() => setValue("hasBattery", "false")}
                                            >
                                                <RadioGroupItem value="false" />
                                                <label className="font-normal text-white cursor-pointer w-full">Não</label>
                                            </div>
                                        </RadioGroup>
                                        {errors.hasBattery && (
                                            <p className="text-xs text-red-400">{errors.hasBattery.message}</p>
                                        )}
                                    </div>

                                    {/* Has EV */}
                                    <div className="space-y-3">
                                        <label className="text-sm font-medium text-slate-300">Tens carro elétrico?</label>
                                        <RadioGroup
                                            value={hasEVVal}
                                            onValueChange={(v) => setValue("hasEV", v)}
                                            className="flex gap-4"
                                        >
                                            <div
                                                className="flex items-center space-x-3 bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex-1 cursor-pointer hover:border-slate-500 transition-colors"
                                                style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                                onClick={() => setValue("hasEV", "true")}
                                            >
                                                <RadioGroupItem value="true" />
                                                <label className="font-normal text-white cursor-pointer w-full">Sim</label>
                                            </div>
                                            <div
                                                className="flex items-center space-x-3 bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex-1 cursor-pointer hover:border-slate-500 transition-colors"
                                                style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                                onClick={() => setValue("hasEV", "false")}
                                            >
                                                <RadioGroupItem value="false" />
                                                <label className="font-normal text-white cursor-pointer w-full">Não</label>
                                            </div>
                                        </RadioGroup>
                                        {errors.hasEV && (
                                            <p className="text-xs text-red-400">{errors.hasEV.message}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Tariff */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Qual é o teu tipo de tarifa de eletricidade?</label>
                                    <Select onValueChange={(v) => setValue("tariff", v)} defaultValue={tariffVal}>
                                        <SelectTrigger
                                            className="h-12 text-white"
                                            style={{ borderColor: "rgb(51,65,85)", background: "rgba(30,41,59,0.5)" }}
                                        >
                                            <SelectValue placeholder="Seleciona uma opção" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-slate-700 text-white" style={{ background: "rgb(30,41,59)", borderColor: "rgb(51,65,85)" }}>
                                            <SelectItem value="Fixa" className="hover:bg-slate-700">Tarifa Fixa (Simples)</SelectItem>
                                            <SelectItem value="Bi-horária" className="hover:bg-slate-700">Bi-horária / Tri-horária</SelectItem>
                                            <SelectItem value="Indexada" className="hover:bg-slate-700">Indexada (Preço do mercado OMIE)</SelectItem>
                                            <SelectItem value="Não sei" className="hover:bg-slate-700">Não tenho a certeza</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.tariff && (
                                        <p className="text-xs text-red-400">{errors.tariff.message}</p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-14 text-lg rounded-xl font-bold shadow-lg transition-all"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            A submeter...
                                        </>
                                    ) : (
                                        "Quero acesso antecipado"
                                    )}
                                </Button>
                                <p className="text-center text-slate-500 text-sm mt-4">
                                    Sem compromisso. Cancelamento a qualquer momento.
                                </p>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
