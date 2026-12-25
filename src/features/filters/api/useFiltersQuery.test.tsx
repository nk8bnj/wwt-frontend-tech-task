import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'

import filterData from '@/shared/temp/filterData.json'

import { useFiltersQuery } from './useFiltersQuery'

const renderFilters = (client = new QueryClient()) =>
	renderHook(useFiltersQuery, {
		wrapper: ({ children }) => (
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		)
	})

afterEach(() => {
	vi.unstubAllGlobals()
})

it('loads the filter groups from the API in their original order', async () => {
	vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(filterData)))
	const { result } = renderFilters()

	expect(result.current.isPending).toBe(true)
	await waitFor(() =>
		expect(result.current.data).toEqual(filterData.filterItems)
	)
})

it('rejects responses without a filter list', async () => {
	vi.stubGlobal(
		'fetch',
		vi.fn().mockResolvedValue(Response.json({ filterItems: {} }))
	)
	const { result } = renderFilters()
	await waitFor(() => expect(result.current.isError).toBe(true))
})

it('treats an empty list as a successful response', async () => {
	vi.stubGlobal(
		'fetch',
		vi.fn().mockResolvedValue(Response.json({ filterItems: [] }))
	)
	const { result } = renderFilters()
	await waitFor(() => expect(result.current.data).toEqual([]))
})

it('reports HTTP errors instead of displaying a failed response', async () => {
	vi.stubGlobal(
		'fetch',
		vi
			.fn()
			.mockResolvedValue(Response.json({ filterItems: [] }, { status: 503 }))
	)
	const { result } = renderFilters()
	await waitFor(() => expect(result.current.isError).toBe(true))
	expect(result.current.error?.message).toContain('503')
})

it('reuses cached groups when the filter modal reopens', async () => {
	const client = new QueryClient()
	const request = vi.fn(async () => Response.json(filterData))
	vi.stubGlobal('fetch', request)
	const first = renderFilters(client)
	await waitFor(() => expect(first.result.current.isSuccess).toBe(true))
	first.unmount()

	const { result } = renderFilters(client)
	expect(result.current.data).toEqual(filterData.filterItems)
	expect(request).toHaveBeenCalledTimes(1)
})
