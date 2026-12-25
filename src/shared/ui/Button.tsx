import type { ComponentPropsWithoutRef } from 'react'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
	variant?: 'primary' | 'secondary'
}

export const Button = ({
	variant = 'primary',
	type = 'button',
	className = '',
	...props
}: ButtonProps) => {
	const colors =
		variant === 'primary'
			? 'bg-accent text-white enabled:hover:bg-[#ff9e59]'
			: 'border-2 border-[#b4b4b4] bg-white text-[#474747] enabled:hover:border-ink'

	return (
		<button
			type={type}
			className={`min-h-16 min-w-46 cursor-pointer rounded-2xl px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50 ${colors} ${className}`}
			{...props}
		/>
	)
}
