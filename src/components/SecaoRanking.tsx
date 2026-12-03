import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import type { RankingCenso, SexoFiltro } from '../types/ibge'

type Props = {
  onSelecionarNome: (nome: string) => void
}

const DECADAS = [
  { valor: '', rotulo: 'Todas as décadas' },
  { valor: '1930', rotulo: '1930' },
  { valor: '1940', rotulo: '1940' },
  { valor: '1950', rotulo: '1950' },
  { valor: '1960', rotulo: '1960' },
  { valor: '1970', rotulo: '1970' },
  { valor: '1980', rotulo: '1980' },
  { valor: '1990', rotulo: '1990' },
  { valor: '2000', rotulo: '2000' },
]

export function SecaoRanking({ onSelecionarNome }: Props) {
  const [decada, setDecada] = useState('')
  const [sexo, setSexo] = useState<SexoFiltro>('')

  const filtros: string[] = []
  if (decada) filtros.push(`decada=${decada}`)
  if (sexo) filtros.push(`sexo=${sexo}`)

  const url =
    filtros.length > 0
      ? `https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking?${filtros.join('&')}`
      : 'https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking'

  const { dados, erro, carregando, tentarDeNovo } = useFetch<RankingCenso[]>(url)
  const lista = dados?.[0]?.res ?? []

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Ranking Nacional (Top 20)</h2>
          <p className="text-xs text-slate-500">
            Filtre por década ou sexo e clique em um nome para ver o gráfico.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={decada}
            onChange={(e) => setDecada(e.target.value)}
            aria-label="Filtrar por década"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-600 focus:outline-none"
          >
            {DECADAS.map((d) => (
              <option key={d.valor} value={d.valor}>
                {d.rotulo}
              </option>
            ))}
          </select>

          <select
            value={sexo}
            onChange={(e) => setSexo(e.target.value as SexoFiltro)}
            aria-label="Filtrar por sexo"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-600 focus:outline-none"
          >
            <option value="">Ambos os sexos</option>
            <option value="F">Feminino</option>
            <option value="M">Masculino</option>
          </select>
        </div>
      </div>

      {carregando && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded-lg bg-slate-200" />
          ))}
        </div>
      )}

      {erro && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>Não foi possível carregar o ranking: {erro}</p>
          <button
            type="button"
            onClick={tentarDeNovo}
            className="mt-2 rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {!carregando && !erro && lista.length === 0 && (
        <p className="py-6 text-center text-sm text-slate-500">
          Nenhum nome encontrado para os filtros selecionados.
        </p>
      )}

      {!carregando && !erro && lista.length > 0 && (
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {lista.map((item) => (
            <li key={item.ranking}>
              <button
                type="button"
                onClick={() => onSelecionarNome(item.nome)}
                className="flex w-full items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-left text-sm transition hover:border-indigo-300 hover:bg-indigo-50"
              >
                <span className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                    {item.ranking}
                  </span>
                  <span className="font-semibold text-slate-800">{item.nome}</span>
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {item.frequencia.toLocaleString('pt-BR')}
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
