"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail } from "lucide-react";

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
                ...values,
                hasBattery: values.hasBattery === "true",
                hasEV: values.hasEV === "true",
                submittedAt: new Date().toISOString(),
            });
            localStorage.setItem("solarpilot_leads", JSON.stringify(existing));
        } catch (e) {
            console.error("Failed to save lead", e);
        }
        setTimeout(() => {
            setIsLoading(false);
            setSubmitted(true);
        }, 600);
    }

    const optionClass = "flex flex-1 items-center justify-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-50 cursor-pointer";
    const selectedClass = "border-[hsl(32,95%,54%)] bg-[hsl(32,95%,54%)]/5 text-zinc-900";
    const defaultClass = "border-zinc-200 text-zinc-600";

    return (
        <section id="acesso-antecipado" className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl"
                >
                    <div className="border-b border-zinc-200 bg-zinc-50 px-8 py-10 sm:px-12 sm:py-12">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl text-zinc-900 sm:text-4xl">
                                Acesso Antecipado
                            </h2>
                            <p className="mt-4 text-base font-sans leading-7 text-zinc-600">
                                O acesso ao SolarPilot é exclusivo e limitado durante a fase beta. Preenche os teus dados para entrares na lista de espera prioritária.
                            </p>
                        </div>
                    </div>

                    <div className="px-8 py-10 sm:px-12 sm:py-12">
                        {submitted ? (
                            <motion.div
                                initial={{ scale: 0.98, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="rounded-xl border border-zinc-100 bg-zinc-50 p-8 text-center"
                            >
                                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[hsl(32,95%,54%)]/10 text-[hsl(32,95%,54%)]">
                                    <CheckCircle2 className="h-7 w-7" />
                                </div>
                                <h3 className="text-xl text-zinc-900">Inscrição Confirmada</h3>
                                <p className="mt-3 text-sm font-sans leading-7 text-zinc-600">
                                    Obrigado pelo interesse. Entraremos em contacto assim que houver disponibilidade para o teu perfil de equipamento.
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-sans font-medium text-zinc-900">Nome <span className="text-zinc-400 font-normal">(Opcional)</span></label>
                                        <Input
                                            placeholder="Primeiro nome"
                                            className="h-11 font-sans rounded-lg border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-[hsl(32,95%,54%)]"
                                            {...register("name")}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-sans font-medium text-zinc-900">Email Trabalhador <span className="text-[hsl(32,95%,54%)]">*</span></label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                            <Input
                                                placeholder="nome@exemplo.com"
                                                className="h-11 font-sans pl-10 rounded-lg border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-[hsl(32,95%,54%)]"
                                                {...register("email")}
                                            />
                                        </div>
                                        {errors.email && <p className="text-xs font-sans text-red-500">{errors.email.message}</p>}
                                    </div>
                                </div>

                                <div className="border-t border-zinc-100 pt-8 grid gap-8 sm:grid-cols-2">
                                    <div className="space-y-3">
                                        <label className="text-sm font-sans font-medium text-zinc-900">Tens bateria solar?</label>
                                        <RadioGroup value={hasBatteryVal} onValueChange={(v) => setValue("hasBattery", v)} className="flex gap-3 font-sans">
                                            <div
                                                onClick={() => setValue("hasBattery", "true")}
                                                className={`${optionClass} ${hasBatteryVal === "true" ? selectedClass : defaultClass}`}
                                            >
                                                <RadioGroupItem value="true" className="sr-only" /> Sim
                                            </div>
                                            <div
                                                onClick={() => setValue("hasBattery", "false")}
                                                className={`${optionClass} ${hasBatteryVal === "false" ? selectedClass : defaultClass}`}
                                            >
                                                <RadioGroupItem value="false" className="sr-only" /> Não
                                            </div>
                                        </RadioGroup>
                                        {errors.hasBattery && <p className="text-xs font-sans text-red-500">{errors.hasBattery.message}</p>}
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-sm font-sans font-medium text-zinc-900">Tens veículo elétrico?</label>
                                        <RadioGroup value={hasEVVal} onValueChange={(v) => setValue("hasEV", v)} className="flex gap-3 font-sans">
                                            <div
                                                onClick={() => setValue("hasEV", "true")}
                                                className={`${optionClass} ${hasEVVal === "true" ? selectedClass : defaultClass}`}
                                            >
                                                <RadioGroupItem value="true" className="sr-only" /> Sim
                                            </div>
                                            <div
                                                onClick={() => setValue("hasEV", "false")}
                                                className={`${optionClass} ${hasEVVal === "false" ? selectedClass : defaultClass}`}
                                            >
                                                <RadioGroupItem value="false" className="sr-only" /> Não
                                            </div>
                                        </RadioGroup>
                                        {errors.hasEV && <p className="text-xs font-sans text-red-500">{errors.hasEV.message}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-sans font-medium text-zinc-900">Qual é o teu tipo de tarifa de eletricidade?</label>
                                    <Select onValueChange={(v) => setValue("tariff", v)} defaultValue={tariffVal}>
                                        <SelectTrigger className="h-11 font-sans rounded-lg border-zinc-200 bg-white text-zinc-900 focus:ring-1 focus:ring-[hsl(32,95%,54%)]">
                                            <SelectValue placeholder="Seleciona o teu plano atual" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl font-sans border-zinc-100 bg-white text-zinc-900 shadow-xl">
                                            <SelectItem value="Fixa" className="focus:bg-zinc-50">Tarifa Fixa Simples</SelectItem>
                                            <SelectItem value="Bi-horária" className="focus:bg-zinc-50">Tarifa Bi-horária / Tri-horária</SelectItem>
                                            <SelectItem value="Indexada" className="focus:bg-zinc-50">Tarifa Indexada (OMIE)</SelectItem>
                                            <SelectItem value="Não sei" className="focus:bg-zinc-50">Não tenho a certeza</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.tariff && <p className="text-xs font-sans text-red-500">{errors.tariff.message}</p>}
                                </div>

                                <div className="pt-4">
                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="h-12 w-full font-sans rounded-lg bg-zinc-900 text-sm font-medium text-white hover:bg-zinc-800"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                A submeter...
                                            </>
                                        ) : (
                                            "Entrar na Lista de Espera"
                                        )}
                                    </Button>
                                    <p className="mt-4 text-center font-sans text-xs text-zinc-500">
                                        Os teus dados são confidenciais. Podes cancelar a qualquer momento.
                                    </p>
                                </div>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
