interface DownloadPlatformDescriptionProps {
	description: string;
}

export default function DownloadPlatformDescription({
	description,
}: DownloadPlatformDescriptionProps) {
	return <div className=" text-pixel-7 text-gray-500 mt-1">{description}</div>;
}
