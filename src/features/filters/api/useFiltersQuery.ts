import { useQuery } from '@tanstack/react-query'

import { getFilters } from './getFilters'

export const useFiltersQuery = () =>
	useQuery({
		queryKey: ['filters'],
		staleTime: Infinity,
		retry: false,
		queryFn: ({ signal }) => getFilters(signal)
	})
