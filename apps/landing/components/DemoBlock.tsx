"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Activity,
    AlertCircle,
    ChevronDown,
    ChevronUp,
    Loader2,
    Play
} from "lucide-react";
import { Button } from "@/components/ui/button";

type PlanHour = {
    hour: number;
    solar_kwh: number;
    load_kwh: number;
    ev_charge_kwh: number;
    battery_charge_kwh: number;
    battery_discharge_kwh: number;
    grid_import_kwh: number;
    grid_export_kwh: number;
    battery_soc_end_kwh: number;
    ev_soc_end_kwh: number;
    reason: string;
};

type PlanResponse = {
    hours: PlanHour[];
    total_cost_eur: number;
    total_import_kwh: number;
    total_export_kwh: number;
    self_consumption_ratio: number;
    battery_cycles_estimate: number;
    ev_target_met: boolean;
    explanation: string[];
};

type ApiError = {
    detail?: string[];
};

type ReasonMeta = {
    label: string;
    detail: string;
};

type ExplanationBlock = {
    windowLabel: string;
    reasonCode: string;
    label: string;
    detail: string;
};

const API_BASE = (process.env.NEXT_PUBLIC_SOLARPILOT_API_BASE || "").trim().replace(/\/$/, "");

const REASON_COPY: Record<string, ReasonMeta> = {
    ev_deadline: {
        label: "Carga do EV",
        detail: "Carregar o veículo antes do deadline definido."
    },
    battery_discharge_peak: {
        label: "Descarga da bateria",
        detail: "Usar a bateria para reduzir custo nas horas mais caras."
    },
    grid_support: {
        label: "Apoio da rede",
        detail: "Importar da rede para cobrir o consumo quando não compensa descarregar a bateria."
    },
    idle: {
        label: "Sem ação",
        detail: "Manter o estado atual porque não existe uma ação melhor para esta hora."
    },
    battery_charge_solar: {
        label: "Carga da bateria",
        detail: "Armazenar excedente solar para usar mais tarde."
    },
    battery_charge_grid: {
        label: "Carga da bateria pela rede",
        detail: "Carregar a bateria a partir da rede numa janela economicamente favorável."
    },
    export_surplus: {
        label: "Exportação de excedente",
        detail: "Vender energia solar excedente à rede."
    },
    solar_peak: {
        label: "Janela de pico solar",
        detail: "Aproveitar a maior produção solar disponível."
    },
};

export function DemoBlock() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<PlanResponse | null>(null);
    const [showHourly, setShowHourly] = useState(false);

    async function handleRunDemo() {
        if (!API_BASE) {
            setError("API não configurada. Define NEXT_PUBLIC_SOLARPILOT_API_BASE.");
            setData(null);
            setShowHourly(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}/scenario/3/optimize`, {
                method: "GET",
                headers: { Accept: "application/json" },
            });

            if (!response.ok) {
                let message = "Falha ao calcular o cenário.";
                try {
                    const errorPayload = (await response.json()) as ApiError;
                    if (Array.isArray(errorPayload.detail) && typeof errorPayload.detail[0] === "string") {
                        message = errorPayload.detail[0];
                    }
                } catch {
                    // fallthrough
                }
                setData(null);
                setShowHourly(false);
                setError(message);
                return;
            }

            const payload = (await response.json()) as unknown;
            if (!isPlanResponse(payload)) {
                setData(null);
                setShowHourly(false);
                setError("Resposta inválida da API.");
                return;
            }

            setData(payload);
            setShowHourly(false);
        } catch {
            setData(null);
            setShowHourly(false);
            setError("Erro de ligação à API. Verifica se o serviço está ativo.");
        } finally {
            setLoading(false);
        }
    }

    const explanationBlocks = data ? data.explanation.map(parseExplanationBlock) : [];

    return (
        <section id="demo" className="bg-zinc-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-[hsl(32,95%,54%)]">
                        Demo Interativa
                    </p>
                    <h2 className="mt-4 text-3xl text-zinc-900 sm:text-4xl">
                        Vê o algoritmo em ação.
                    </h2>
                    <p className="mt-4 text-base font-sans leading-7 text-zinc-600">
                        Simula um cenário real e descobre como o SolarPilot otimiza a triagem entre painéis, bateria e o veículo elétrico.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-5">
                            <div className="flex flex-col justify-between border-b border-zinc-200 bg-zinc-50 p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
                                <div>
                                    <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold font-sans text-zinc-600 shadow-sm">
                                        <Activity className="h-3.5 w-3.5 text-[hsl(32,95%,54%)]" />
                                        Cenário 3 Pronto
                                    </div>
                                    <h4 className="text-xl text-zinc-900">Iniciar Simulação</h4>
                                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                                        Esta demo executa o motor em tempo real utilizando os dados meteorológicos e as tarifas em vigor.
                                    </p>
                                </div>

                                <div className="mt-10">
                                    <Button
                                        size="lg"
                                        onClick={handleRunDemo}
                                        disabled={loading}
                                        className="w-full h-12 bg-zinc-900 text-white hover:bg-zinc-800"
                                    >
                                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                                        {loading ? "A calcular..." : "Executar Algoritmo"}
                                    </Button>
                                    {error && (
                                        <div className="mt-4 flex items-start gap-2 text-sm text-red-600">
                                            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                            <span>{error}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-8 lg:col-span-3">
                                {data ? (
                                    <div className="space-y-8">
                                        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                                            <Metric label="Custo Total" value={`${formatNumber(data.total_cost_eur)}€`} highlight />
                                            <Metric label="Importação" value={`${formatNumber(data.total_import_kwh)} kWh`} />
                                            <Metric label="Exportação" value={`${formatNumber(data.total_export_kwh)} kWh`} />
                                            <Metric label="Autoconsumo" value={formatPercent(data.self_consumption_ratio)} />
                                            <Metric label="Ciclos Bateria" value={formatNumber(data.battery_cycles_estimate)} />
                                            <Metric label="Target EV" value={data.ev_target_met ? "Atingido" : "Falhou"} />
                                        </div>

                                        <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <h5 className="text-sm text-zinc-900">Lógica de Otimização</h5>
                                                    <p className="mt-1 text-xs font-sans text-zinc-500">
                                                        Resumo técnico em linguagem legível, organizado por blocos horários.
                                                    </p>
                                                </div>
                                            </div>

                                            {explanationBlocks.length ? (
                                                <ul className="mt-4 space-y-3">
                                                    {explanationBlocks.map((block, index) => (
                                                        <li
                                                            key={`${block.windowLabel}-${block.reasonCode}-${index}`}
                                                            className="rounded-lg border border-zinc-200 bg-white p-4"
                                                        >
                                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                                <div className="min-w-0">
                                                                    <div className="flex flex-wrap items-center gap-2">
                                                                        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-600">
                                                                            {block.windowLabel}
                                                                        </span>
                                                                        <span className="text-sm font-medium text-zinc-900">{block.label}</span>
                                                                    </div>
                                                                    <p className="mt-2 text-sm leading-6 text-zinc-600">{block.detail}</p>
                                                                </div>
                                                                <code className="rounded-md bg-zinc-100 px-2 py-1 text-[11px] text-zinc-500">
                                                                    {block.reasonCode}
                                                                </code>
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <div className="mt-4 rounded-lg border border-dashed border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-500">
                                                    Sem justificação.
                                                </div>
                                            )}
                                        </div>

                                        <button
                                            onClick={() => setShowHourly(!showHourly)}
                                            className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
                                        >
                                            {showHourly ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                            {showHourly ? "Ocultar detalhe horário" : "Ver detalhe horário"}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-8 text-center text-sm text-zinc-500">
                                        Os resultados da otimização e KPIs do plano aparecerão aqui após a execução da demo.
                                    </div>
                                )}
                            </div>
                        </div>

                        {data && showHourly && (
                            <div className="border-t border-zinc-200 bg-zinc-50 p-0 sm:p-6 lg:p-8">
                                <div className="mb-4 hidden sm:block">
                                    <h5 className="text-sm text-zinc-900">Simulação Horária</h5>
                                    <p className="text-xs font-sans text-zinc-500">Plano gerado de hora a hora para o cenário teste.</p>
                                </div>
                                <div className="overflow-x-auto sm:rounded-lg sm:border sm:border-zinc-200 bg-white">
                                    <table className="w-full text-left text-xs whitespace-nowrap text-zinc-600">
                                        <thead className="border-b border-zinc-200 bg-zinc-50 font-medium text-zinc-900">
                                            <tr>
                                                <th className="px-4 py-3">Hora</th>
                                                <th className="py-3 px-3">Solar</th>
                                                <th className="py-3 px-3">Consumo</th>
                                                <th className="py-3 px-3">EV</th>
                                                <th className="py-3 px-3">Rede (+ / -)</th>
                                                <th className="py-3 px-3">Bateria (- / +)</th>
                                                <th className="py-3 px-4">Motivo</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-100">
                                            {data.hours.map((hour) => {
                                                const meta = getReasonMeta(hour.reason);

                                                return (
                                                    <tr key={hour.hour}>
                                                        <td className="px-4 py-3 font-medium text-zinc-900">{formatHour(hour.hour)}</td>
                                                        <td className="px-3 py-3">{formatNumber(hour.solar_kwh, 1)}</td>
                                                        <td className="px-3 py-3">{formatNumber(hour.load_kwh, 1)}</td>
                                                        <td className="px-3 py-3">{formatNumber(hour.ev_charge_kwh, 1)}</td>
                                                        <td className="px-3 py-3">
                                                            {formatNumber(hour.grid_import_kwh, 1)} / {formatNumber(hour.grid_export_kwh, 1)}
                                                        </td>
                                                        <td className="px-3 py-3">
                                                            {formatNumber(hour.battery_discharge_kwh, 1)} / {formatNumber(hour.battery_charge_kwh, 1)}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <div className="flex flex-col gap-1">
                                                                <span className="text-xs font-medium text-zinc-900">{meta.label}</span>
                                                                <span className="text-[11px] leading-5 text-zinc-500">{meta.detail}</span>
                                                                <code className="text-[11px] text-zinc-400">{hour.reason}</code>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function Metric({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div>
            <div className="mb-1 text-xs font-medium text-zinc-500">{label}</div>
            <div className={`text-xl font-semibold tracking-tight ${highlight ? "text-[hsl(32,95%,54%)]" : "text-zinc-900"}`}>
                {value}
            </div>
        </div>
    );
}

function formatNumber(value: number, digits = 2) {
    return value.toFixed(digits);
}

function formatPercent(value: number) {
    return `${(value * 100).toFixed(1)}%`;
}

function formatHour(hour: number) {
    return `${String(hour).padStart(2, "0")}:00`;
}

function formatHourWindow(startHour: number, endHour: number) {
    return `${formatHour(startHour)}-${String(endHour).padStart(2, "0")}:59`;
}

function getReasonMeta(reason: string): ReasonMeta {
    return REASON_COPY[reason] ?? {
        label: reason.replaceAll("_", " "),
        detail: "Ação calculada pelo motor para esta janela horária."
    };
}

function parseExplanationBlock(raw: string): ExplanationBlock {
    const rangeMatch = raw.match(/^hours?\s+(\d+)-(\d+):\s*([a-z_]+)$/i);
    if (rangeMatch) {
        const startHour = Number(rangeMatch[1]);
        const endHour = Number(rangeMatch[2]);
        const reasonCode = rangeMatch[3];
        const meta = getReasonMeta(reasonCode);

        return {
            windowLabel: formatHourWindow(startHour, endHour),
            reasonCode,
            label: meta.label,
            detail: meta.detail,
        };
    }

    const singleMatch = raw.match(/^hour\s+(\d+):\s*([a-z_]+)$/i);
    if (singleMatch) {
        const hour = Number(singleMatch[1]);
        const reasonCode = singleMatch[2];
        const meta = getReasonMeta(reasonCode);

        return {
            windowLabel: formatHourWindow(hour, hour),
            reasonCode,
            label: meta.label,
            detail: meta.detail,
        };
    }

    return {
        windowLabel: "Bloco horário",
        reasonCode: "n/a",
        label: "Explicação do motor",
        detail: raw,
    };
}

function isPlanResponse(value: unknown): value is PlanResponse {
    if (!value || typeof value !== "object") return false;
    const candidate = value as Partial<PlanResponse>;
    return (
        Array.isArray(candidate.hours) &&
        Array.isArray(candidate.explanation) &&
        typeof candidate.total_cost_eur === "number" &&
        typeof candidate.total_import_kwh === "number" &&
        typeof candidate.total_export_kwh === "number" &&
        typeof candidate.self_consumption_ratio === "number" &&
        typeof candidate.battery_cycles_estimate === "number" &&
        typeof candidate.ev_target_met === "boolean"
    );
}
