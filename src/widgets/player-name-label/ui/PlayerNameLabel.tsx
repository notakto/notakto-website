interface PlayerNameLabelProps {
	name: string;
}

export default function PlayerNameLabel({ name }: PlayerNameLabelProps) {
	return (
		<div className=" text-pixel-8 sm:text-[11px] md:text-xs text-stone-300 uppercase tracking-wider truncate">
			{name}
		</div>
	);
}
