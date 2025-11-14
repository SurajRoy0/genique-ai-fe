"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import ImagePreviewDrawer from "./ImagePreviewDrawer";
import Loader from "@/components/common/Loader";
import GalleryCard from "./GalleryCard";
import { get } from "@/utils/apiHandlers";
import { IAlbum, IImage } from "@/interfaces";
import { albumStore } from "@/store/useStore";
import Masonry from 'react-masonry-css';

interface FetchImagesResponse {
  success: boolean;
  message: string;
  data: {
    images: IImage[];
    totalPages: number;
    totalImages: number;
  };
}

const breakpointColumnsObj = {
  default: 4,
  1100: 3,
  700: 2,
  500: 1
};

const fetchImages = async (page: number, albumId: string | undefined) => {
  try {
    const { data, success, message }: FetchImagesResponse = await get(`/media/images?albumId=${albumId || ''}&page=${page}&limit=10`);

    return {
      images: data.images,
      page: page,
      total_pages: data.totalPages,
      total: data.totalImages,
      success: success,
      message: message,
    };
  } catch (error) {
    console.log(error)
    throw new Error("Error fetching images");
  }
};

const InfiniteGallery = () => {
  const [selectedImage, setSelectImage] = useState<any>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const currentAlbum: IAlbum | undefined = albumStore(state => state.selectedAlbum);

  const { isLoading, data, hasNextPage, fetchNextPage, isFetchingNextPage, refetch } =
    useInfiniteQuery({
      queryKey: ["images", currentAlbum?._id],
      queryFn: ({ pageParam = 1 }) => fetchImages(pageParam, currentAlbum?._id),
      getNextPageParam: (lastPage) => {
        return lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: !!currentAlbum?._id,
    });

  useEffect(() => {
    if (!hasNextPage) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        fetchNextPage();
      }
    });

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [hasNextPage, fetchNextPage]);

  const photos = useMemo(() => {
    return data?.pages.flatMap((page) => page.images);
  }, [data]);

  return (
    <section className="container">
      {isLoading ? (
        <Loader className="min-h-[40vh]" />
      ) : photos && photos.length < 1 ? (
        <div className="w-full aspect-video flex items-center justify-center">
          <p className="text-lg text-muted-foreground font-normal">No Image Available!</p>
        </div>
      ) : (
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="my-masonry-grid"
          columnClassName="my-masonry-grid_column"
        >
          {photos?.map((photo, idx) => (
            <GalleryCard
              key={photo._id}
              image={photo}
              setSelectImage={setSelectImage}
              idx={idx}
            />
          ))}
        </Masonry>
      )}

      {/* Loader while fetching next page */}
      {isFetchingNextPage && <Loader />}

      {/* Infinite scroll sentinel */}
      {hasNextPage && (
        <div ref={sentinelRef} className="p-4">
          <Loader />
        </div>
      )}

      {/* Image Preview Drawer */}
      <ImagePreviewDrawer refetch={refetch} setSelectImage={setSelectImage} image={selectedImage} />
    </section>
  );
};

export default InfiniteGallery;
