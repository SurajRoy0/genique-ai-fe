"use client";

import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { IImage } from "@/interfaces";
import { useMedia } from '@/hooks/useMedia';
import { useAlbum } from '@/hooks/useAlbum';
import { albumStore } from '@/store/useStore';
import AlertDialogPop from "@/components/common/AlertDialogPop";
import ImagePreviewImage from "./ImagePreviewImage";
import ImagePreviewActions from "./ImagePreviewActions";
import ImagePreviewMetadata from "./ImagePreviewMetadata";
import AlbumSelectorDialog from "./AlbumSelectorDialog";

interface Props {
    image: IImage;
    setSelectImage: (image: IImage | null) => void;
    refetch: () => void;
}

const ImagePreviewDrawer: React.FC<Props> = React.memo(({ image, setSelectImage, refetch }) => {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [albumDialogOpen, setAlbumDialogOpen] = useState(false);
    const [selectedAlbumId, setSelectedAlbumId] = useState<string | undefined>(undefined);

    const { deleteImage, handleFavoriteImage, galleryLoading } = useMedia();
    const { addImageToAlbum, albumLoading } = useAlbum();
    const { albums: allAlbums, selectedAlbum } = albumStore((state) => state);

    const isInAlbum = image?.albums?.some(
        (item) => item?.title !== "all" && item?._id === selectedAlbum?._id
    );

    const handleDeleteConfirm = async () => {
        await deleteImage(image._id, () => {
            setSelectImage(null);
            refetch();
            setDeleteDialogOpen(false);
        });
    };


    const handleFavorite = async () => {
        const updatedImage = await handleFavoriteImage(image._id, refetch);
        setSelectImage(updatedImage);
    };

    const handleAddToAlbum = async () => {
        const updatedImage = await addImageToAlbum(image._id, (selectedAlbum?.title === 'all' ?selectedAlbumId : selectedAlbum?._id ) as string , () => {
            refetch();
            setAlbumDialogOpen(false);
            setSelectedAlbumId(undefined)
        });
        setSelectImage(updatedImage);
    };

    return (
        <Sheet open={!!image} onOpenChange={() => setSelectImage(null)}>
            <SheetContent className="max-w-full sm:max-w-xl w-full backdrop-blur-md bg-background/60">
                <SheetHeader className="mb-2">
                    <SheetTitle className="text-2xl w-full">Image Details</SheetTitle>
                </SheetHeader>
                <div className="w-full h-full overflow-y-auto pb-10">
                    <ImagePreviewImage image={image} />
                    <ImagePreviewActions
                        image={image}
                        onDownloadClick={() => { }}
                        onShareClick={() => { }}
                        onFavoriteClick={handleFavorite}
                        onAlbumClick={() => setAlbumDialogOpen(true)}
                        onDeleteClick={() => setDeleteDialogOpen(true)}
                        isInAlbum={isInAlbum}
                    />
                    <ImagePreviewMetadata image={image} />
                </div>

                <AlertDialogPop
                    open={deleteDialogOpen}
                    onClose={() => setDeleteDialogOpen(false)}
                    title="Confirmation"
                    description="Are you sure you want to Delete?"
                    actionText="Delete"
                    onConfirm={handleDeleteConfirm}
                    isLoading={galleryLoading}
                />

                <AlbumSelectorDialog
                    open={albumDialogOpen}
                    onClose={() => {
                        setAlbumDialogOpen(false);
                        setSelectedAlbumId(undefined);
                    }}
                    albums={allAlbums}
                    selectedAlbumId={selectedAlbumId}
                    setSelectedAlbumId={setSelectedAlbumId}
                    onConfirm={handleAddToAlbum}
                    isInAlbum={isInAlbum}
                    imageAlbums={image?.albums}
                    isLoading={albumLoading}
                />
            </SheetContent>
        </Sheet>
    );
});

export default ImagePreviewDrawer;
