import type { NomeCenso } from '../types/ibge'

type Props = {
  series: NomeCenso[]
  favoritos: string[]
  onAlternarFavorito: (nome: string) => void
}

const CORES = [
  { barra: 'bg-indigo-600', badge: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { barra: 'bg-amber-500', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
  { barra: 'bg-teal-600', badge: 'bg-teal-100 text-teal-800 border-teal-300' },
]

function formatarDecada(periodo: string): string {
  if (periodo === '1930[') return '<1930'
  return periodo.slice(1, 5)
}

export function GraficoBarras({ series, favoritos, onAlternarFavorito }: Props) {
  if (series.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="font-medium text-slate-700">Nenhum registro encontrado no Censo 2010.</p>
        <p className="mt-1 text-sm text-slate-500">
          Digite um nome válido sem acentos (ex.: ANA, JOAO, RAFAEL).
        </p>
      </div>
    )
  }

  const periodos = series[0].res.map((r) => r.periodo)

  const maiorFrequencia = Math.max(
    1,
    ...series.flatMap((s) => s.res.map((r) => r.frequencia)),
  )

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {series.map((item, idx) => {
            const cor = CORES[idx]
            const ehFav = favoritos.includes(item.nome)
            return (
              <div
                key={item.nome}
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${cor.badge}`}
              >
                <span className={`inline-block h-2.5 w-2.5 rounded-full ${cor.barra}`} />
                <span>{item.nome}</span>
                <button
                  type="button"
                  onClick={() => onAlternarFavorito(item.nome)}
                  title={ehFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
                  className="ml-1 text-sm leading-none hover:opacity-75"
                >
                  {ehFav ? '★' : '☆'}
                </button>
              </div>
            )
          })}
        </div>
        <span className="text-xs text-slate-400">Fonte: IBGE — Censo 2010</span>
      </div>

      <div className="overflow-x-auto pt-4">
        <div className="flex min-w-[540px] items-end justify-between gap-2 border-b border-slate-200 pb-2">
          {periodos.map((periodo) => (
            <div key={periodo} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-52 w-full items-end justify-center gap-1 px-1">
                {series.map((serie, idx) => {
                  const registro = serie.res.find((r) => r.periodo === periodo)
                  const freq = registro ? registro.frequencia : 0
                  const alturaPct = Math.max(freq > 0 ? 4 : 0, Math.round((freq / maiorFrequencia) * 100))
                  const cor = CORES[idx]

                  return (
                    <div
                      key={serie.nome}
                      style={{ height: `${alturaPct}%` }}
                      title={`${serie.nome} (${formatarDecada(periodo)}): ${freq.toLocaleString('pt-BR')} registros`}
                      className={`w-full max-w-[22px] rounded-t transition-all duration-300 ${cor.barra}`}
                    />
                  )
                })}
              </div>
              <span className="text-xs font-medium text-slate-600">
                {formatarDecada(periodo)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-3">
        {series.map((serie, idx) => {
          const total = serie.res.reduce((acc, r) => acc + r.frequencia, 0)
          const cor = CORES[idx]
          return (
            <div
              key={serie.nome}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
            >
              <span className="font-semibold text-slate-700">
                <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${cor.barra}`} />
                {serie.nome}
              </span>
              <span className="font-mono text-slate-600">
                {total.toLocaleString('pt-BR')} total
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
