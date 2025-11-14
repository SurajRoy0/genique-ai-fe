import { useState } from "react";
import { get, post, del } from "@/utils/apiHandlers";
import { errorToast, successToast } from "@/utils/toasters";
import { IAlbum } from "@/interfaces";
import { albumStore } from "@/store/useStore";

export const useAlbum = () => {
  const { setAlbums, setSelectedAlbum } = albumStore(state => state);
  const [albumLoading, setAlbumLoading] = useState(false);
  const [createAlbumOpen, setCreateAlbumOpen] = useState(false);

  const handleSelectAlbum = (album: IAlbum) => {
    setSelectedAlbum(album);
  };

  const handleCreateAlbum = async (albumTitle: string) => {
    setAlbumLoading(true);
    try {
      const { success, data, message } = await post('/albums', { title: albumTitle });

      if (success && data) {
        successToast('Success!', 'Album created successfully.');
        await fetchAlbums();
        setCreateAlbumOpen(false);
        setSelectedAlbum(data);
      } else {
        errorToast('Error!', message || 'Failed to create album.');
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Album creation failed.';
      errorToast('Error!', errorMessage);
    } finally {
      setAlbumLoading(false);
    }
  };

  const fetchAlbums = async () => {
    setAlbumLoading(true);
    try {
      const { success, data, message } = await get('/albums');
      if (success && Array.isArray(data)) {
        setAlbums(data);

        if (data.length > 0) {
          setSelectedAlbum(data[data.length - 1]);
        }
      } else {
        errorToast('Error!', message || 'Failed to fetch albums.');
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Fetching albums failed.';
      errorToast('Error!', errorMessage);
    } finally {
      setAlbumLoading(false);
    }
  };

  const handleDeleteAlbum = async (albumId: string, cb?:()=> void) => {
    setAlbumLoading(true);
    try {
      const { success, message } = await del(`/albums/${albumId}`);
      if (success) {
        successToast('Deleted!', 'Album deleted successfully.');
        cb?.()
        await fetchAlbums();
      } else {
        errorToast('Error!', message || 'Failed to delete album.');
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Album deletion failed.';
      errorToast('Error!', errorMessage);
    } finally {
      setAlbumLoading(false);
    }
  };


  const addImageToAlbum = async (imageId: string, albumId: string, cb?:()=> void) => {
    setAlbumLoading(true)
    try {
      const { success, message, data } = await post(`/albums/add-image`, {
        imageId,
        albumId,
      });

      if (success) {
        // Show success toast or notification
        successToast("Success!", message);
        cb?.()
        return data
      } else {
        // Show error toast if the addition fails
        errorToast("Error!", message);
      }
    } catch (error: any) {
      // Handle error
      const errorMessage =
        error?.response?.data?.message || error?.message || "Failed to add or removed from album";
      errorToast("Error!", errorMessage);
    } finally {
      setAlbumLoading(false)
    }
  };




  return {
    albumLoading,
    createAlbumOpen,
    setCreateAlbumOpen,
    handleSelectAlbum,
    handleCreateAlbum,
    fetchAlbums,
    handleDeleteAlbum,
    addImageToAlbum
  };
};
