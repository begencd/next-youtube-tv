import Image from "next/image";

export default function DeviceCard({
  image,
  title,
}: {
  image: string;
  title: string;
}) {
  return (
    <div className="bg-device-card-bg rounded-2xl w-full lg:w-[calc(50%-1.5rem)]">
      {image && (
        <Image
          src={image}
          alt={title}
          className="w-full h-full object-cover aspect-[1920/960] overflow-hidden -mt-16 "
          width={580}
          height={314}
        />
      )}
      <h2 className="font-bold xl:text-4xl sm:text-2xl text-base text-center text-background  xl:mb-12">
        {title}
      </h2>
    </div>
  );
}
