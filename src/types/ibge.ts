export type FrequenciaDecada = {
  periodo: string
  frequencia: number
}

export type NomeCenso = {
  nome: string
  sexo: string | null
  localidade: string
  res: FrequenciaDecada[]
}

export type ItemRanking = {
  nome: string
  frequencia: number
  ranking: number
}

export type RankingCenso = {
  localidade: string
  sexo: string | null
  res: ItemRanking[]
}

export type SexoFiltro = '' | 'M' | 'F'
