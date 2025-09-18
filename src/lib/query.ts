import { QueryClient } from '@tanstack/react-query'

export const qc = new QueryClient()

export const qk = {
  officer: ['officer'] as const,
  kingdom: (k: number) => ['kingdom', k] as const,
  krpActive: (k: number) => ['krp', k, 'active'] as const,
  krpList: (k: number) => ['krp', k, 'list'] as const,
  officersList: (k: number) => ['officers', k] as const,
}
