interface ShortcutActionLabelProps {
	value: string;
}

export default function ShortcutActionLabel({
	value,
}: ShortcutActionLabelProps) {
	return <dd className=" text-pixel-8 text-gray-500">{value}</dd>;
}
