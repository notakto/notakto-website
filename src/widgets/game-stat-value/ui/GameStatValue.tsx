interface GameStatValueProps {
	value: string | number;
}

export default function GameStatValue({ value }: GameStatValueProps) {
	return <div className=" text-sm text-stone-300">{value}</div>;
}
