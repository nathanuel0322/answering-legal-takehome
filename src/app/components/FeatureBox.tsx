import Image from "next/image";

export function FeatureBox({
    icon,
    alt,
    title,
    description,
}: {
    icon: string;
    alt: string;
    title: string;
    description: string;
}) {
    return (
        <div className="flex flex-col items-center p-6 rounded-lg w-full max-w-xs mx-auto sm:max-w-none sm:mx-0 !text-dark featurebox aspect-square bg-white justify-around lg:w-1/4">
            <Image src={icon} alt={alt} width={64} height={64} />
            <h3 className="font-semibold text-xl mt-4">{title}</h3>
            <div className="w-full bg-info h-0.5 rounded-[10px]" />
            <p className="text-center mt-2">{description}</p>
        </div>
    );
}
