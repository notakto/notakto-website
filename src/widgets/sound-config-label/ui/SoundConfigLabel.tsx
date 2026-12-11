interface SoundConfigLabelProps {
	label: string;
	htmlFor: string;
}

const SoundConfigLabel = ({ label, htmlFor }: SoundConfigLabelProps) => (
	<label
		htmlFor={htmlFor}
		className="text-stone-300  uppercase tracking-wider text-pixel-8 flex-1 text-left">
		{label}
	</label>
);

export default SoundConfigLabel;
