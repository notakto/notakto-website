interface MoveLogCellLabelProps {
	row: number;
	col: number;
}

export default function MoveLogCellLabel({ row, col }: MoveLogCellLabelProps) {
	return (
		<span className=" text-pixel-7 text-gray-500">
			[{row},{col}]
		</span>
	);
}
