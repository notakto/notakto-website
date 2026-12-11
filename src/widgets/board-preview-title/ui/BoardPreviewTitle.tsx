interface BoardPreviewTitleProps {
	boardNumber: number;
}

export default function BoardPreviewTitle({
	boardNumber,
}: BoardPreviewTitleProps) {
	return (
		<span className=" text-pixel-9 sm:text-pixel-10 text-stone-300 uppercase tracking-wider">
			Board {boardNumber}
		</span>
	);
}
