import type { FilterItem } from '@/shared/api/types/Filter'
import filtersUrl from '@/shared/temp/filterData.json?url'

export const getFilters = async (
	signal: AbortSignal
): Promise<FilterItem[]> => {
	const response = await fetch(filtersUrl, { signal })
	if (!response.ok) {
		throw new Error(`Failed to load filters (HTTP ${response.status})`)
	}

	const data: { filterItems: FilterItem[] } = await response.json()
	if (!Array.isArray(data?.filterItems)) {
		throw new Error('Expected a filterItems array')
	}

	return data.filterItems
}
