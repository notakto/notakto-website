interface WalletValueProps {
	value: number;
	label: string;
}

export default function WalletValue({ value, label }: WalletValueProps) {
	return (
		<span className=" text-pixel-10 text-yellow-500">
			{value} {label}
		</span>
	);
}
