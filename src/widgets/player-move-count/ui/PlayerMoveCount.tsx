interface PlayerMoveCountProps {
	moveCount: number;
	align?: "left" | "right";
}

export default function PlayerMoveCount({
	moveCount,
	align = "left",
}: PlayerMoveCountProps) {
	return (
		<div
			className={`flex items-center gap-2 mt-1 ${
				align === "right" ? "justify-end" : ""
			}`}>
			<span className=" text-pixel-8 md:text-pixel-9 text-stone-400">
				{moveCount} MOVES
			</span>
		</div>
	);
}
