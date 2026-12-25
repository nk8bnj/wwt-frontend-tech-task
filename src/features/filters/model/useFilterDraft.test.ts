import { act, renderHook } from '@testing-library/react'

import { type FilterItem, FilterType } from '@/shared/api/types/Filter'

import { useFiltersStore } from './filtersStore'
import { useFilterDraft } from './useFilterDraft'

const groups: FilterItem[] = [
	{
		id: 'meal',
		name: 'Meals',
		type: FilterType.OPTION,
		options: [
			{ id: 'breakfast', name: 'Breakfast' },
			{ id: 'lunch', name: 'Lunch' }
		]
	},
	{
		id: 'facilities',
		name: 'Facilities',
		type: FilterType.OPTION,
		options: [{ id: 'parking', name: 'Parking' }]
	}
]

afterEach(() => {
	useFiltersStore.setState(useFiltersStore.getInitialState())
})

it('keeps edits local until confirmed and restores the saved selection on reopen', () => {
	const { result, unmount } = renderHook(() => useFilterDraft(groups))
	act(() => result.current.toggle('meal', 'breakfast'))
	expect(result.current.isSelected('meal', 'breakfast')).toBe(true)
	expect(useFiltersStore.getState().filters).toEqual([])

	act(() => result.current.confirm())
	expect(useFiltersStore.getState().filters).toEqual([
		{ id: 'meal', type: 'OPTION', optionsIds: ['breakfast'] }
	])
	act(() => result.current.toggle('meal', 'lunch'))
	unmount()

	const reopened = renderHook(() => useFilterDraft(groups))
	expect(reopened.result.current.isSelected('meal', 'breakfast')).toBe(true)
	expect(reopened.result.current.isSelected('meal', 'lunch')).toBe(false)
})

it('saves groups and options in API order and omits empty groups', () => {
	const { result } = renderHook(() => useFilterDraft(groups))
	act(() => {
		result.current.toggle('facilities', 'parking')
		result.current.toggle('meal', 'lunch')
		result.current.toggle('meal', 'breakfast')
	})
	act(() => result.current.confirm())
	expect(useFiltersStore.getState().filters).toEqual([
		{ id: 'meal', type: 'OPTION', optionsIds: ['breakfast', 'lunch'] },
		{ id: 'facilities', type: 'OPTION', optionsIds: ['parking'] }
	])
	act(() => {
		result.current.toggle('facilities', 'parking')
		result.current.toggle('meal', 'breakfast')
	})
	act(() => result.current.confirm())
	expect(useFiltersStore.getState().filters).toEqual([
		{ id: 'meal', type: 'OPTION', optionsIds: ['lunch'] }
	])
})

it('only clears saved filters after confirming a reset', () => {
	const { result } = renderHook(() => useFilterDraft(groups))
	act(() => result.current.toggle('meal', 'lunch'))
	act(() => result.current.confirm())
	act(() => result.current.reset())
	expect(result.current.isSelected('meal', 'lunch')).toBe(false)
	expect(useFiltersStore.getState().filters).toHaveLength(1)
	act(() => result.current.confirm())
	expect(useFiltersStore.getState().filters).toEqual([])
})
