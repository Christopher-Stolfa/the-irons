import Image from "next/image";

type ResourceImageProps = {
  src: string;
  alt: string;
  size?: number;
};

export function ResourceImage({ src, alt, size = 72 }: ResourceImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="rounded-md object-cover"
    />
  );
}
