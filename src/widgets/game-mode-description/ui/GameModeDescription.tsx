interface GameModeDescriptionProps {
	description: string;
}

export default function GameModeDescription({
	description,
}: GameModeDescriptionProps) {
	return (
		<div className=" text-pixel-7 text-gray-500 mt-2 leading-relaxed">
			{description}
		</div>
	);
}
