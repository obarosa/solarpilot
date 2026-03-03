# SolarPilot Core v0.1

SolarPilot Core e o motor de decisao energetica standalone do produto SolarPilot. O objetivo deste pacote e concentrar a logica deterministica que podera correr da mesma forma em Cloud ou Edge no futuro, sem depender ainda de APIs, hardware, bases de dados ou frameworks web.

O core recebe perfis horarios de producao solar, consumo, precos, bateria e EV, gera um plano para as proximas 24 horas e devolve metricas agregadas. O modelo e simples e explicavel: heuristica para cumprir o deadline do EV, otimizacao discreta da bateria e simulacao deterministica para validar o plano.

## Estrutura

Dentro do monorepo, este pacote vive em `packages/core`:

```text
/packages/core
  /src/solarpilot_core
    __init__.py
    types.py
    profiles.py
    /models
      battery.py
      ev.py
      grid.py
    /optimizer
      engine.py
      scoring.py
      heuristics.py
    /simulator
      simulate.py
      metrics.py
  /tests
    test_optimizer_basic.py
    test_scenarios_end_to_end.py
  /cli
    main.py
  README.md
  pyproject.toml
```

## Instalacao

Corre estes comandos a partir de `packages/core`:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m ensurepip --upgrade
python -m pip install --upgrade pip setuptools wheel
python -m pip install -e ".[dev]"
```

Se o `venv` vier sem `pip` em algumas instalacoes de macOS, corre `python -m ensurepip --upgrade`.

## Correr o CLI

```bash
python -m cli.main run --scenario 1
python -m cli.main run --scenario 3 --print-hourly
```

O output inclui:

- resumo de custo, importacao, exportacao, autoconsumo, ciclos de bateria e target do EV
- tabela horaria opcional com acoes e SOCs
- explanation agregada por blocos contiguos de reasons

## Correr testes

```bash
pytest
```

Os testes cobrem regras base do contrato, comportamento do otimizador e dois cenarios completos end-to-end.

## Modelo v0.1

- horizonte fixo de 24 horas nos cenarios demo, embora o core aceite qualquer horizonte consistente
- `deadline_hour` do EV e inclusivo; `ev_target_met` e avaliado no final dessa hora
- o EV pode usar `solar_only` ou `solar_and_grid`
- a bateria nunca carrega e descarrega na mesma hora
- a bateria descarrega apenas para servir a carga da casa
- a bateria nao descarrega para exportacao nem para carregar o EV
- a carga do EV nao usa a bateria no v0.1
- `cycle_penalty_eur_per_kwh` representa uma penalizacao de throughput, ou seja, custo de desgaste por kWh processado pela bateria
- `grid_import_kwh` e `grid_export_kwh` sao clampados com `max(0.0, ...)` na simulacao para eliminar artefactos de arredondamento

## Limitacoes

- sem previsoes probabilisticas
- sem ML
- sem integracoes reais com inversores, marcas ou cloud APIs
- sem V2G
- sem arbitragem por exportacao ativa da bateria
- otimizacao aproximada para um modelo simplificado e explicavel

## Proximos passos

- API Cloud para servir o motor remotamente
- runtime Edge para decisao local e offline
- integracao com previsoes reais de solar, consumo e tarifas
