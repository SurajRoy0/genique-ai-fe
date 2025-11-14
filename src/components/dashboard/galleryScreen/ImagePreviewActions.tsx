import { DownloadIcon, FileHeart, HeartIcon, Minus, Plus, Trash2Icon } from "lucide-react";
import SharePopover from "@/components/common/SharePopover";
import { IImage } from "@/interfaces";
import { openPreviewImage, getImageUrl } from "@/utils/helperFunctions";

interface Props {
  image: IImage;
  onFavoriteClick: () => void;
  onAlbumClick: () => void;
  onDeleteClick: () => void;
  isInAlbum: boolean;
  onDownloadClick: () => void;
  onShareClick: () => void;
}

const ImagePreviewActions: React.FC<Props> = ({
  image,
  onFavoriteClick,
  onAlbumClick,
  onDeleteClick,
  isInAlbum,
}) => {

  return (
    <div className="flex items-center justify-end w-full py-4 gap-7 my-1">
      <div
        className="cursor-pointer"
        onClick={() => openPreviewImage(getImageUrl(image?.url) as string, image.metadata.output_format as string)}
      >
        <DownloadIcon className="size-5"/>
      </div>
      <div  className="cursor-pointer">
        <SharePopover image={image} />
      </div>
      <div  className="cursor-pointer" onClick={onFavoriteClick} >
        {image?.isFavorite ? <FileHeart className="size-5"/> : <HeartIcon className="size-5" />}
      </div>
      <div  className="cursor-pointer" onClick={onAlbumClick} >
        {isInAlbum ? <Minus /> : <Plus />}
      </div>
      <div  className="cursor-pointer" onClick={onDeleteClick} >
        <Trash2Icon className="size-5" />
      </div>
    </div>
  );
};

export default ImagePreviewActions;
