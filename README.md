# Explorador de Nomes do Brasil — Atividade 3 (TIAW)

Aplicação web desenvolvida em React, TypeScript e Tailwind CSS que consome a API de Nomes do Censo 2010 do IBGE (IFTM — Campus Uberaba Parque Tecnológico).

## Tema Visual

- **Paleta:** Índigo profundo (`indigo-950` / `indigo-600`) combinado com Âmbar (`amber-500`) e Verde-azulado (`teal-600`) sobre fundo neutro (`slate-100`) para diferenciar até 3 séries simultâneas no gráfico comparativo.
- **Layout:** Cabeçalho institucional, barra de busca com favoritos persistidos, gráfico comparativo em barras proporcionais e painel de ranking nacional filtrável.

## Funcionalidades

- Hook genérico `useFetch<T>` com estados de carregamento, erro, nova tentativa e cancelamento via `AbortController`
- Hook `useLocalStorage<T>` com inicialização preguiçosa para salvar e remover nomes favoritos
- Busca e comparação simultânea de até 3 nomes por década com gráfico de barras em CSS/Tailwind
- Ranking nacional (Top 20) com filtros controlados por década e sexo
- Tratamento de estados de interface: skeleton (`animate-pulse`), erro com botão "Tentar de novo" e aviso de busca vazia

## Preview

![Preview da Aplicação](./p3.png)
