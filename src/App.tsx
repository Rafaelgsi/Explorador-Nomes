import { useState, type FormEvent } from 'react'
import { useFetch } from './hooks/useFetch'
import { useLocalStorage } from './hooks/useLocalStorage'
import { GraficoBarras } from './components/GraficoBarras'
import { SecaoRanking } from './components/SecaoRanking'
import type { NomeCenso } from './types/ibge'

function normalizarNome(texto: string): string {
  return texto.trim().toUpperCase()
}

export function App() {
  const [campoBusca, setCampoBusca] = useState('ANA, JOAO')
  const [nomesAtivos, setNomesAtivos] = useState<string[]>(['ANA', 'JOAO'])
  const [aviso, setAviso] = useState('')
  const [favoritos, setFavoritos] = useLocalStorage<string[]>('ibge-nomes-favoritos', [
    'MARIA',
    'GABRIEL',
  ])

  const url =
    nomesAtivos.length > 0
      ? `https://servicodados.ibge.gov.br/api/v2/censos/nomes/${nomesAtivos
          .map((n) => encodeURIComponent(n.toLowerCase()))
          .join('|')}`
      : null

  const { dados, erro, carregando, tentarDeNovo } = useFetch<NomeCenso[]>(url)

  function aplicarNomes(listaBruta: string[]) {
    const limpos = listaBruta.map(normalizarNome).filter((n) => n.length > 0)
    const unicos = limpos.filter((nome, index) => limpos.indexOf(nome) === index)

    if (unicos.length === 0) {
      setAviso('Digite pelo menos um nome válido.')
      return
    }

    if (unicos.length > 3) {
      setAviso('Máximo de 3 nomes para comparação simultânea. Exibindo os 3 primeiros.')
    } else {
      setAviso('')
    }

    const selecionados = unicos.slice(0, 3)
    setNomesAtivos(selecionados)
    setCampoBusca(selecionados.join(', '))
  }

  function handleBuscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    aplicarNomes(campoBusca.split(','))
  }

  function alternarFavorito(nome: string) {
    const normalizado = normalizarNome(nome)
    setFavoritos((lista) =>
      lista.includes(normalizado)
        ? lista.filter((item) => item !== normalizado)
        : [...lista, normalizado],
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-indigo-950 text-white shadow">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            TIAW — IFTM Uberaba • Censo Demográfico IBGE
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Explorador de Nomes do Brasil
          </h1>
          <p className="mt-1 text-sm text-indigo-200">
            Compare a popularidade de até 3 nomes ao longo das décadas e consulte o ranking nacional.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6">
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <form onSubmit={handleBuscar} className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="busca-nomes" className="sr-only">
                Buscar ou comparar até 3 nomes separados por vírgula
              </label>
              <input
                id="busca-nomes"
                type="text"
                value={campoBusca}
                onChange={(e) => setCampoBusca(e.target.value)}
                placeholder="Ex.: ANA, JOAO, RAFAEL (até 3 nomes separados por vírgula)"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Buscar / Comparar
            </button>
          </form>

          {aviso && <p className="text-xs font-medium text-amber-700">{aviso}</p>}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Favoritos:
            </span>
            {favoritos.length === 0 ? (
              <span className="text-xs text-slate-400">
                Clique na estrela (☆) no gráfico para salvar nomes favoritos.
              </span>
            ) : (
              favoritos.map((fav) => (
                <span
                  key={fav}
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-800"
                >
                  <button
                    type="button"
                    onClick={() => aplicarNomes([fav])}
                    className="hover:underline"
                  >
                    {fav}
                  </button>
                  <button
                    type="button"
                    onClick={() => alternarFavorito(fav)}
                    aria-label={`Remover ${fav} dos favoritos`}
                    className="ml-0.5 text-indigo-400 hover:text-red-600"
                  >
                    ×
                  </button>
                </span>
              ))
            )}
          </div>
        </section>

        {carregando && (
          <div className="h-72 animate-pulse rounded-xl bg-slate-200" />
        )}

        {erro && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            <p className="font-semibold">Erro ao consultar a API do IBGE: {erro}</p>
            <button
              type="button"
              onClick={tentarDeNovo}
              className="mt-3 rounded-lg bg-red-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
            >
              Tentar de novo
            </button>
          </div>
        )}

        {!carregando && !erro && dados && (
          <GraficoBarras
            series={dados}
            favoritos={favoritos}
            onAlternarFavorito={alternarFavorito}
          />
        )}

        <SecaoRanking onSelecionarNome={(nome) => aplicarNomes([nome])} />
      </main>
    </div>
  )
}

export default App
