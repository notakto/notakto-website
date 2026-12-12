import type { ButtonHTMLAttributes } from "react";

export function SoundConfigButton({
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			className="bg-rose-700 hover:bg-rose-600 text-stone-300 py-2 text-pixel-9  uppercase tracking-wider flex-1 border-3 border-zinc-600 shadow-[3px_3px_0_var(--color-slate-950)] cursor-pointer"
			{...props}
		/>
	);
}
