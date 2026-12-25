import { type ReactNode, useId, useLayoutEffect, useRef } from 'react'

import closeIcon from './close.svg?url'

interface ModalProps {
	title: string
	closeLabel: string
	onClose: () => void
	children: ReactNode
}

export const Modal = ({ title, closeLabel, onClose, children }: ModalProps) => {
	const ref = useRef<HTMLDialogElement>(null)
	const titleId = useId()

	useLayoutEffect(() => {
		const dialog = ref.current!
		dialog.showModal()
		return () => {
			// Close the inner confirmation first so focus returns to the page trigger.
			dialog.querySelector<HTMLDialogElement>('dialog[open]')?.close()
			dialog.close()
		}
	}, [])

	return (
		<dialog
			ref={ref}
			aria-labelledby={titleId}
			onCancel={event => {
				event.preventDefault()
				event.stopPropagation()
				onClose()
			}}
			className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-7xl rounded-2xl bg-white p-4 text-ink shadow-[0_2px_6px_#00000024] backdrop:bg-black/40 sm:p-8 lg:w-[calc(100%-10rem)]"
		>
			<header className="relative flex min-h-11 items-center justify-center px-11">
				<h2
					id={titleId}
					className="text-center text-2xl leading-[1.2] font-medium wrap-anywhere sm:text-[40px]"
				>
					{title}
				</h2>
				<button
					type="button"
					aria-label={closeLabel}
					onClick={onClose}
					className="absolute -right-2.5 flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-black/5"
				>
					<img
						src={closeIcon}
						alt=""
						width="24"
						height="24"
					/>
				</button>
			</header>
			{children}
		</dialog>
	)
}
