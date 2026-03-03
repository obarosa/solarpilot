"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Battery, CarFront, ChevronDown, ChevronUp, LoaderCircle, PlayCircle, TrendingDown, TrendingUp, Zap } from "lucide-react";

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

const API_BASE = (process.env.NEXT_PUBLIC_SOLARPILOT_API_BASE || "").trim().replace(/\/$/, "");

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
                headers: {
                    Accept: "application/json",
                },
            });

            if (!response.ok) {
                let message = "Não foi possível calcular a demo.";

                try {
                    const errorPayload = (await response.json()) as ApiError;
                    if (Array.isArray(errorPayload.detail) && typeof errorPayload.detail[0] === "string") {
                        message = errorPayload.detail[0];
                    }
                } catch {
                    message = "Não foi possível calcular a demo.";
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
            setError("Não foi possível ligar à API. Verifica se o serviço está ativo.");
        } finally {
            setLoading(false);
        }
    }

    const explanation = data?.explanation.length ? data.explanation : ["Sem explicação disponível para este cenário."];

    return (
        <section id="demo" className="py-16 md:py-24 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="dark-glass-card rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden"
                >
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[hsl(32,95%,54%)] via-slate-900 to-slate-900 z-0 pointer-events-none" />

                    <div className="relative z-10">
                        <div className="grid md:grid-cols-[0.95fr_1.05fr] gap-10 items-start">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300 mb-5">
                                    <PlayCircle className="w-3.5 h-3.5 text-[hsl(32,95%,54%)]" />
                                    Demo ao vivo
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                                    Vê o motor a decidir em tempo real.
                                </h2>
                                <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
                                    Testa agora um cenário real do motor SolarPilot e vê a estratégia calculada para solar, bateria e veículo elétrico.
                                </p>

                                <div className="flex flex-col items-start gap-4">
                                    <Button
                                        size="lg"
                                        className="rounded-full px-6 shadow-md shadow-[hsl(32,95%,54%)]/15"
                                        onClick={handleRunDemo}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
                                                A calcular...
                                            </>
                                        ) : (
                                            "Testar demo"
                                        )}
                                    </Button>

                                    <p className="text-sm text-slate-500 max-w-md">
                                        Demo baseada num cenário exemplo. Integrações reais e Edge device serão adicionados mais tarde.
                                    </p>
                                    <p className="text-xs text-slate-500/90 max-w-md leading-relaxed">
                                        Se a landing estiver online, não uses localhost; aponta para um URL público da API.
                                    </p>
                                </div>

                                {error && (
                                    <div
                                        className="mt-6 rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-100 flex items-start gap-3"
                                        role="alert"
                                        aria-live="polite"
                                    >
                                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
                                        <span>{error}</span>
                                    </div>
                                )}
                            </div>

                            <div className="min-w-0">
                                {data ? (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
                                            <KpiCard icon={TrendingDown} label="Custo total" value={`${formatNumber(data.total_cost_eur)} EUR`} accent="text-[hsl(32,95%,54%)]" />
                                            <KpiCard icon={Zap} label="Importação total" value={`${formatNumber(data.total_import_kwh)} kWh`} accent="text-sky-300" />
                                            <KpiCard icon={TrendingUp} label="Exportação total" value={`${formatNumber(data.total_export_kwh)} kWh`} accent="text-emerald-300" />
                                            <KpiCard icon={Battery} label="Autoconsumo" value={formatPercent(data.self_consumption_ratio)} accent="text-white" />
                                            <KpiCard icon={Battery} label="Ciclos bateria" value={formatNumber(data.battery_cycles_estimate)} accent="text-amber-300" />
                                            <KpiCard icon={CarFront} label="Target EV" value={formatBool(data.ev_target_met)} accent={data.ev_target_met ? "text-emerald-300" : "text-red-300"} />
                                        </div>

                                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-5">
                                            <h3 className="text-white text-lg font-bold mb-3">Explicação</h3>
                                            <ul className="space-y-2 text-sm text-slate-300">
                                                {explanation.map((item) => (
                                                    <li key={item} className="flex items-start gap-3">
                                                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[hsl(32,95%,54%)] shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setShowHourly((current) => !current)}
                                            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                                        >
                                            {showHourly ? (
                                                <>
                                                    <ChevronUp className="w-4 h-4" />
                                                    Esconder detalhe por hora
                                                </>
                                            ) : (
                                                <>
                                                    <ChevronDown className="w-4 h-4" />
                                                    Ver detalhe por hora
                                                </>
                                            )}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="rounded-[2rem] border border-white/10 bg-slate-800/60 p-6 md:p-7">
                                        <div className="flex items-center gap-3 text-slate-300 mb-4">
                                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                                                <Zap className="w-5 h-5 text-[hsl(32,95%,54%)]" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-slate-400">Motor pronto</div>
                                                <div className="font-bold text-white">Cenário 3 disponível para teste</div>
                                            </div>
                                        </div>
                                        <p className="text-sm leading-relaxed text-slate-400">
                                            Corre a demo para veres os KPIs do plano, a explicação do motor e o detalhe horário calculado pela API.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {data && showHourly && (
                            <div className="mt-8 rounded-[2rem] border border-white/10 bg-slate-950/60 p-4 md:p-5">
                                <div className="flex items-center justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-white">Detalhe por hora</h3>
                                        <p className="text-sm text-slate-400">Resumo compacto das 24 horas do plano calculado.</p>
                                    </div>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-left text-xs text-slate-300">
                                        <thead className="text-slate-400 uppercase tracking-[0.18em]">
                                            <tr className="border-b border-white/10">
                                                <th className="py-3 pr-4 font-medium">hr</th>
                                                <th className="py-3 pr-4 font-medium">solar</th>
                                                <th className="py-3 pr-4 font-medium">load</th>
                                                <th className="py-3 pr-4 font-medium">ev</th>
                                                <th className="py-3 pr-4 font-medium">bat+</th>
                                                <th className="py-3 pr-4 font-medium">bat-</th>
                                                <th className="py-3 pr-4 font-medium">grid+</th>
                                                <th className="py-3 pr-4 font-medium">grid-</th>
                                                <th className="py-3 pr-4 font-medium">soc bat</th>
                                                <th className="py-3 pr-4 font-medium">soc ev</th>
                                                <th className="py-3 font-medium">reason</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.hours.map((hour) => (
                                                <tr key={hour.hour} className="border-b border-white/5 last:border-b-0">
                                                    <td className="py-3 pr-4 text-white font-medium">{String(hour.hour).padStart(2, "0")}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.solar_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.load_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.ev_charge_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.battery_charge_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.battery_discharge_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.grid_import_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.grid_export_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.battery_soc_end_kwh, 1)}</td>
                                                    <td className="py-3 pr-4">{formatNumber(hour.ev_soc_end_kwh, 1)}</td>
                                                    <td className="py-3 whitespace-nowrap">
                                                        <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-slate-200">
                                                            {hour.reason}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function KpiCard({
    icon: Icon,
    label,
    value,
    accent,
}: {
    icon: typeof TrendingDown;
    label: string;
    value: string;
    accent: string;
}) {
    return (
        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400 mb-3">
                <Icon className={`w-3.5 h-3.5 ${accent}`} />
                <span>{label}</span>
            </div>
            <div className={`text-lg font-bold ${accent}`}>{value}</div>
        </div>
    );
}

function formatNumber(value: number, digits = 2) {
    return value.toFixed(digits);
}

function formatPercent(value: number) {
    return `${(value * 100).toFixed(1)}%`;
}

function formatBool(value: boolean) {
    return value ? "Sim" : "Não";
}

function isPlanResponse(value: unknown): value is PlanResponse {
    if (!value || typeof value !== "object") {
        return false;
    }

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
