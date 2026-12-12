
import Image from "next/image";

const images = [
  "/images/image-1.jpg",
  "/images/image-2.jpg",
  "/images/image-3.jpg",
  "/images/image-4.jpg",
  "/images/image-5.jpg",
];

export default function ImagesGallerySection() {
  return (
    <div className="flex flex-row justify-center gap-6 py-12 overflow-x-fix">
      {images.map((image, index) => (
        <div
          key={image}
          className={`relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800 ${
            index % 2 === 0 ? "rotate-2" : "-rotate-2"
          }`}
        >
          <Image
            src={image}
            alt={`Gallery image ${index + 1}`}
            fill
            sizes="(max-width: 640px) 176px, 288px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
