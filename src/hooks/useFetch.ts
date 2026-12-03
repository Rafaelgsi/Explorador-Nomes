import { useEffect, useState } from 'react'

type Resposta<T> = {
  url: string | null
  dados: T | null
  erro: string | null
}

export function useFetch<T>(url: string | null) {
  const [tentativa, setTentativa] = useState(0)
  const [resposta, setResposta] = useState<Resposta<T>>({
    url: null,
    dados: null,
    erro: null,
  })

  useEffect(() => {
    if (!url) return

    const controle = new AbortController()

    fetch(url, { signal: controle.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json() as Promise<T>
      })
      .then((dados) => setResposta({ url, dados, erro: null }))
      .catch((e: Error) => {
        if (e.name !== 'AbortError') {
          setResposta({ url, dados: null, erro: e.message })
        }
      })

    return () => controle.abort()
  }, [url, tentativa])

  const atual = resposta.url === url

  function tentarDeNovo() {
    setResposta({ url: null, dados: null, erro: null })
    setTentativa((n) => n + 1)
  }

  return {
    dados: atual ? resposta.dados : null,
    erro: atual ? resposta.erro : null,
    carregando: !!url && !atual,
    tentarDeNovo,
  }
}
