import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFiltersStore } from '@/features/filters/model/filtersStore'
import { FiltersModal } from '@/features/filters/ui/FiltersModal'
import { Button } from '@/shared/ui/Button'

export const App = () => {
	const { t } = useTranslation('filter')
	const [open, setOpen] = useState(false)
	const filters = useFiltersStore(state => state.filters)

	return (
		<main className="mx-auto max-w-4xl px-5 py-12 text-ink">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-2xl font-medium">{t('selected')}</h1>
				<Button
					aria-haspopup="dialog"
					onClick={() => setOpen(true)}
				>
					{t('open')}
				</Button>
			</div>
			<pre className="mt-6 overflow-auto rounded-2xl bg-gray-50 p-5 text-sm">
				{JSON.stringify(filters, null, 2)}
			</pre>
			{open && <FiltersModal onClose={() => setOpen(false)} />}
		</main>
	)
}
