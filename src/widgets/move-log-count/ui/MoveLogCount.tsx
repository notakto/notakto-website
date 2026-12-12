interface MoveLogCountProps {
	count: number;
}

export default function MoveLogCount({ count }: MoveLogCountProps) {
	return <span className=" text-pixel-8 text-gray-500">{count}</span>;
}
