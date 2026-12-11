interface DownloadPlatformNameProps {
	name: string;
}

export default function DownloadPlatformName({
	name,
}: DownloadPlatformNameProps) {
	return <div className=" text-pixel-10 text-stone-300 uppercase">{name}</div>;
}
