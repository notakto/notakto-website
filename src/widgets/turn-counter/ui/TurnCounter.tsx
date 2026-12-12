interface TurnCounterProps {
	moveCount: number;
}

export default function TurnCounter({ moveCount }: TurnCounterProps) {
	return (
		<div className=" text-pixel-10 sm:text-[11px] md:text-xs text-gray-500 uppercase tracking-wider">
			TURN {moveCount + 1}
		</div>
	);
}
