interface MoveLogBoardLabelProps {
	board: number;
}

export default function MoveLogBoardLabel({ board }: MoveLogBoardLabelProps) {
	return <span className=" text-pixel-9 text-stone-300">B{board + 1}</span>;
}
