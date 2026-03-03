import { Plug, BrainCircuit, ShieldCheck, Zap, Activity, BarChart } from "lucide-react";

export function Features() {
    return (
        <section id="funcionalidades" className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Cabeçalho */}
                <div className="mx-auto max-w-2xl text-center">
                    {/* Eyebrow: DM Sans, pequeno, uppercase, laranja */}
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-[hsl(32,95%,54%)]">
                        Porquê o SolarPilot?
                    </p>
                    {/* H2: Plus Jakarta Sans 700 via CSS global */}
                    <h2 className="mt-4 text-3xl text-zinc-900 sm:text-4xl">
                        Inteligência Local. Controlo Total.
                    </h2>
                    {/* Subtítulo: DM Sans */}
                    <p className="mt-4 text-base font-sans leading-7 text-zinc-600">
                        O SolarPilot não é apenas um dashboard de monitorização. É um cérebro local que toma decisões de energia em tempo real, maximizando a tua poupança.
                    </p>
                </div>

                {/* Grid de Funcionalidades */}
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">

                        <div className="flex flex-col">
                            {/* Título de item: Plus Jakarta Sans 700 via CSS global */}
                            <dt className="flex items-center gap-x-3 text-base text-zinc-900">
                                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm">
                                    <Plug className="h-5 w-5 text-zinc-500" />
                                </div>
                                Integração Universal
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-sm font-sans leading-7 text-zinc-600">
                                <p className="flex-auto">
                                    Compatível com inversores, baterias e carregadores EV das marcas principais através de protocolos locais. Sem dependência de clouds proprietárias, com resposta imediata.
                                </p>
                            </dd>
                        </div>

                        <div className="flex flex-col">
                            <dt className="flex items-center gap-x-3 text-base text-zinc-900">
                                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm">
                                    <BrainCircuit className="h-5 w-5 text-zinc-500" />
                                </div>
                                Motor de Otimização
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-sm font-sans leading-7 text-zinc-600">
                                <p className="flex-auto">
                                    Algoritmos que cruzam o mercado ibérico (OMIE), previsão meteorológica local e histórico de consumo — decidindo o melhor uso da energia, hora a hora.
                                </p>
                            </dd>
                        </div>

                        <div className="flex flex-col">
                            <dt className="flex items-center gap-x-3 text-base text-zinc-900">
                                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm">
                                    <ShieldCheck className="h-5 w-5 text-zinc-500" />
                                </div>
                                100% Local & Privado
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-sm font-sans leading-7 text-zinc-600">
                                <p className="flex-auto">
                                    Os teus dados de consumo nunca saem da tua rede. Todo o processamento e a tomada de decisão são executados num gateway local e seguro.
                                </p>
                            </dd>
                        </div>

                    </dl>
                </div>

                {/* Diagrama de Fluxo */}
                <div className="mx-auto mt-24 max-w-4xl rounded-2xl border border-zinc-200 bg-zinc-50 p-8 sm:p-12 shadow-sm">
                    <div className="mb-10 text-center">
                        {/* H3: Plus Jakarta Sans 700 via CSS global */}
                        <h3 className="text-xl text-zinc-900">Como tudo se interliga</h3>
                        <p className="mt-2 text-sm font-sans text-zinc-500">
                            O ciclo de otimização local no teu quadro elétrico.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-dashed border-zinc-300"></div>
                        </div>

                        <div className="relative flex justify-between">
                            <div className="bg-zinc-50 px-2 sm:px-4">
                                <div className="flex flex-col items-center gap-3">
                                    <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                                        <Zap className="h-6 w-6 text-zinc-400" />
                                    </div>
                                    <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[hsl(32,95%,54%)]">Energia</span>
                                </div>
                            </div>

                            <div className="bg-zinc-50 px-2 sm:px-4">
                                <div className="flex flex-col items-center gap-3">
                                    <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-[hsl(32,95%,54%)] bg-white shadow-md">
                                        <Activity className="h-6 w-6 text-[hsl(32,95%,54%)]" />
                                    </div>
                                    <span className="text-xs font-sans font-semibold uppercase tracking-widest text-zinc-900">SolarPilot</span>
                                </div>
                            </div>

                            <div className="bg-zinc-50 px-2 sm:px-4">
                                <div className="flex flex-col items-center gap-3">
                                    <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                                        <BarChart className="h-6 w-6 text-zinc-400" />
                                    </div>
                                    <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[hsl(32,95%,54%)]">Ação</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
                        <p className="text-sm font-sans leading-7 text-zinc-600 text-center sm:text-left">
                            Recolhe dados dos inversores em tempo real, tarifas dinâmicas e condições solares.
                        </p>
                        <p className="text-sm font-sans leading-7 text-zinc-600 text-center">
                            Simula cenários e toma as melhores decisões para reduzir o encargo e maximizar o lucro.
                        </p>
                        <p className="text-sm font-sans leading-7 text-zinc-600 text-center sm:text-right">
                            Envia instruções imediatas às baterias e ao carregador EV, automatizando a tua gestão.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
