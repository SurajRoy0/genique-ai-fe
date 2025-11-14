import Image from "next/image";
import { IImage } from "@/interfaces";
import { getImageUrl, parseAspectRatio } from "@/utils/helperFunctions";

const ImagePreviewImage: React.FC<{ image: IImage }> = ({ image }) => {
  const aspectRatio = parseAspectRatio(image?.metadata.aspect_ratio as string) || "1/1";

  return (
    <div className="relative w-full" style={{ aspectRatio }}>
      {image?.url && (
        <Image
          src={getImageUrl(image.url) as string}
          alt={image?.metadata.prompt || "image"}
          fill
          className="object-cover group-hover:scale-110 transition-all duration-300 ease-linear"
        />
      )}
    </div>
  );
};

export default ImagePreviewImage;
