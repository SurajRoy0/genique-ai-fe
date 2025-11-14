"use client";;
import { AlbumSelector } from '@/components/common/AlbumSelector';
import SectionWrapper from '@/components/common/SectionWrapper';
import { useAlbum } from '@/hooks/useAlbum';
import InfiniteGallery from '@/components/dashboard/galleryScreen/InfiniteImageGallery';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCallback } from 'react';

const queryClient = new QueryClient();
const GalleryScreen = () => {
  const {
    albumLoading,
    handleSelectAlbum,
    handleCreateAlbum,
    setCreateAlbumOpen,
    createAlbumOpen,
    handleDeleteAlbum,
  } = useAlbum();

  const memoizedHandleSelectAlbum = useCallback(handleSelectAlbum, [handleSelectAlbum]);
  const memoizedHandleCreateAlbum = useCallback(handleCreateAlbum, [handleCreateAlbum]);
  const memoizedHandleDeleteAlbum = useCallback(handleDeleteAlbum, [handleDeleteAlbum]);


  return (
    <SectionWrapper
      title="My Images"
      description="Here you can see all the images which you have generated. Click on any image to view details."
      actionBtn={
        <AlbumSelector
          onAlbumSelect={memoizedHandleSelectAlbum}
          onCreateAlbum={memoizedHandleCreateAlbum}
          setCreateAlbumOpen={setCreateAlbumOpen}
          createAlbumOpen={createAlbumOpen}
          isLoading={albumLoading}
          handleDeleteAlbum={memoizedHandleDeleteAlbum}
        />
      }
    >
      <QueryClientProvider client={queryClient}>
        <InfiniteGallery />
      </QueryClientProvider>
    </SectionWrapper>
  );
};

export default GalleryScreen;
