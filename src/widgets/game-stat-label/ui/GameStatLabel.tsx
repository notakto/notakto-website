interface GameStatLabelProps {
	label: string;
}

export default function GameStatLabel({ label }: GameStatLabelProps) {
	return (
		<div className=" text-pixel-7 text-gray-500 uppercase mt-0.5">{label}</div>
	);
}
