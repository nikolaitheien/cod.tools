import { getOfficer, listOfficers } from '@/api/officers'
import { qk } from '@/lib/query'
import { useQuery } from '@tanstack/react-query'

export const useOfficer = () =>
  useQuery({ queryKey: qk.officer, queryFn: getOfficer, staleTime: 60_000 })

export const useOfficersList = (k: number) =>
  useQuery({
    queryKey: qk.officersList(k),
    queryFn: () => listOfficers(k),
    enabled: !!k,
    staleTime: 60_000,
  })
