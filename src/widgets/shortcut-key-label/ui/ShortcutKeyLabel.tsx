interface ShortcutKeyLabelProps {
	value: string;
}

export default function ShortcutKeyLabel({ value }: ShortcutKeyLabelProps) {
	return (
		<dt className=" font-extrabold text-pixel-9 text-stone-300">{value}</dt>
	);
}
