import type { ComponentPropsWithoutRef } from 'react'

type CheckboxProps = Omit<
	ComponentPropsWithoutRef<'input'>,
	'type' | 'children'
> & {
	label: string
}

export const Checkbox = ({ label, ...props }: CheckboxProps) => (
	<label className="flex cursor-pointer items-center gap-4 text-base leading-6 text-ink has-disabled:cursor-not-allowed has-disabled:opacity-50">
		<span className="relative flex size-6 shrink-0 items-center justify-center">
			<input
				{...props}
				type="checkbox"
				className="peer absolute inset-0 size-full cursor-[inherit] opacity-0"
			/>
			<svg
				aria-hidden="true"
				viewBox="0 0 16 16"
				className="pointer-events-none size-5 rounded-[3px] border-2 border-ink text-transparent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink"
			>
				<path
					d="M3 8l3 3 7-7"
					stroke="currentColor"
					strokeWidth="2"
					fill="none"
				/>
			</svg>
		</span>
		{label}
	</label>
)
