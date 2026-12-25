import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { FilterItem } from '@/shared/api/types/Filter'
import { Button } from '@/shared/ui/Button'
import { Checkbox } from '@/shared/ui/Checkbox'
import { Modal } from '@/shared/ui/Modal'

import { useFiltersQuery } from '../api/useFiltersQuery'
import { useFilterDraft } from '../model/useFilterDraft'

interface FiltersModalProps {
	onClose: () => void
}

interface FilterFormProps extends FiltersModalProps {
	groups: FilterItem[]
}

const FilterForm = ({ groups, onClose }: FilterFormProps) => {
	const { t } = useTranslation('filter')
	const { isSelected, toggle, reset, confirm } = useFilterDraft(groups)
	const [confirming, setConfirming] = useState(false)

	return (
		<>
			<form
				onSubmit={event => {
					event.preventDefault()
					setConfirming(true)
				}}
			>
				{groups.map(group => (
					<fieldset
						key={group.id}
						className="border-b border-black/20 py-6 sm:py-8"
					>
						<legend className="float-left mb-6 w-full text-xl leading-tight font-medium sm:text-2xl">
							{group.name}
						</legend>
						<div className="clear-both grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
							{group.options.map(option => (
								<Checkbox
									key={option.id}
									label={option.name}
									checked={isSelected(group.id, option.id)}
									onChange={() => toggle(group.id, option.id)}
								/>
							))}
						</div>
					</fieldset>
				))}
				<footer className="mt-8 grid justify-items-center gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
					<Button
						type="submit"
						className="sm:col-start-2"
					>
						{t('apply')}
					</Button>
					<button
						type="button"
						onClick={reset}
						className="min-h-11 cursor-pointer text-sm underline underline-offset-4 sm:justify-self-end"
					>
						{t('reset')}
					</button>
				</footer>
			</form>
			{confirming && (
				<Modal
					title={t('confirmTitle')}
					closeLabel={t('close')}
					onClose={() => setConfirming(false)}
				>
					<div className="mt-10 flex flex-col justify-center gap-4 sm:mt-30 sm:flex-row sm:gap-8">
						<Button
							variant="secondary"
							className="sm:w-70"
							onClick={() => setConfirming(false)}
						>
							{t('cancel')}
						</Button>
						<Button
							className="sm:w-70"
							onClick={() => {
								confirm()
								onClose()
							}}
						>
							{t('confirm')}
						</Button>
					</div>
				</Modal>
			)}
		</>
	)
}

export const FiltersModal = ({ onClose }: FiltersModalProps) => {
	const { t } = useTranslation('filter')
	const query = useFiltersQuery()

	return (
		<Modal
			title={t('title')}
			closeLabel={t('close')}
			onClose={onClose}
		>
			{query.isPending ? (
				<p
					role="status"
					className="py-8 text-center"
				>
					{t('loading')}
				</p>
			) : query.isError ? (
				<div className="mt-8 space-y-4 text-center">
					<p role="alert">{t('error')}</p>
					<Button onClick={() => query.refetch()}>{t('retry')}</Button>
				</div>
			) : query.data.length ? (
				<FilterForm
					groups={query.data}
					onClose={onClose}
				/>
			) : (
				<p
					role="status"
					className="py-8 text-center"
				>
					{t('empty')}
				</p>
			)}
		</Modal>
	)
}
