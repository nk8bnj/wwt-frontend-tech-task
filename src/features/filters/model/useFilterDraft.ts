import { useState } from 'react'

import type { FilterItem } from '@/shared/api/types/Filter'

import { useFiltersStore } from './filtersStore'

export const useFilterDraft = (groups: FilterItem[]) => {
	const saved = useFiltersStore(state => state.filters)
	const setFilters = useFiltersStore(state => state.setFilters)
	const [draft, setDraft] = useState(
		() => new Map(saved.map(({ id, optionsIds }) => [id, optionsIds]))
	)

	const isSelected = (groupId: string, optionId: string) =>
		draft.get(groupId)?.includes(optionId) ?? false

	const toggle = (groupId: string, optionId: string) => {
		setDraft(previous => {
			const ids = previous.get(groupId) ?? []
			const next = ids.includes(optionId)
				? ids.filter(id => id !== optionId)
				: [...ids, optionId]
			return new Map(previous).set(groupId, next)
		})
	}

	const confirm = () => {
		const filters = groups.flatMap(({ id, type, options }) => {
			const optionsIds = options
				.filter(option => isSelected(id, option.id))
				.map(option => option.id)
			return optionsIds.length ? [{ id, type, optionsIds }] : []
		})
		setFilters(filters)
	}

	const reset = () => setDraft(new Map())

	return { isSelected, toggle, confirm, reset }
}
