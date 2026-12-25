import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'

import { useFiltersStore } from '@/features/filters/model/filtersStore'
import '@/shared/i18n'
import filterData from '@/shared/temp/filterData.json'

import { App } from './App'

beforeEach(() => {
	// jsdom lacks the native dialog methods. Browsers dispatch cancel on Escape.
	Object.assign(HTMLDialogElement.prototype, {
		showModal(this: HTMLDialogElement) {
			this.open = true
		},
		close(this: HTMLDialogElement) {
			this.open = false
		}
	})
	vi.stubGlobal('fetch', async () => Response.json(filterData))
	render(
		<QueryClientProvider client={new QueryClient()}>
			<App />
		</QueryClientProvider>
	)
})

afterEach(() => {
	Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
	Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
	vi.unstubAllGlobals()
	useFiltersStore.setState(useFiltersStore.getInitialState())
})

const click = (name: string) =>
	fireEvent.click(screen.getByRole('button', { name }))
const openFilters = async () => {
	click('Filters')
	return screen.findByRole('checkbox', { name: 'Parking' })
}
const output = () =>
	JSON.parse(screen.getByRole('main').querySelector('pre')!.textContent!)

it('publishes only confirmed selections and restores them until reset is confirmed', async () => {
	fireEvent.click(await openFilters())
	click('Apply')
	expect(output()).toEqual([])
	click('Apply new filter')
	const saved = [{ id: 'FACILITIES', type: 'OPTION', optionsIds: ['parking'] }]
	expect(output()).toEqual(saved)
	expect(await openFilters()).toBeChecked()
	click('Reset all settings')
	click('Apply')
	click('Use old filter')
	click('Close')
	expect(output()).toEqual(saved)
	expect(await openFilters()).toBeChecked()
	click('Reset all settings')
	click('Apply')
	click('Apply new filter')
	expect(output()).toEqual([])
})

it('cancels only the top dialog and discards the draft when the form closes', async () => {
	fireEvent.click(await openFilters())
	click('Apply')
	const confirmation = screen.getByRole('dialog', {
		name: 'Do you want to apply new filter'
	})
	fireEvent(confirmation, new Event('cancel', { cancelable: true }))
	expect(confirmation).not.toBeInTheDocument()
	expect(screen.getByRole('checkbox', { name: 'Parking' })).toBeChecked()
	click('Close')
	expect(await openFilters()).not.toBeChecked()
})
