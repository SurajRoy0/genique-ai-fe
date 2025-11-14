'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CardWrapper from './CardWrapper';
import { IAlbum } from '@/interfaces';
import { albumStore } from '@/store/useStore';
import { PlusIcon, Trash2Icon } from 'lucide-react';
import AlertDialogPop from './AlertDialogPop';

interface AlbumSelectorProps {
  onAlbumSelect: (album: IAlbum) => void;
  onCreateAlbum: (albumName: string) => void;
  createAlbumOpen: boolean;
  setCreateAlbumOpen: (prevState: boolean) => void;
  isLoading: boolean;
  handleDeleteAlbum: (albumId: string, cb?: () => void) => void;
}

export const AlbumSelector = React.memo(({
  onAlbumSelect,
  onCreateAlbum,
  setCreateAlbumOpen,
  createAlbumOpen,
  isLoading,
  handleDeleteAlbum
}: AlbumSelectorProps) => {
  const { albums, selectedAlbum } = albumStore(state => state)
  const [newAlbumName, setNewAlbumName] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<string | null>(null);

  const handleSelect = (selectedValue: string) => {
    if (selectedValue === 'create') {
      setCreateAlbumOpen(true);
    } else {
      const foundAlbum = albums.find((album) => album._id === selectedValue);
      if (foundAlbum) {
        onAlbumSelect(foundAlbum);
      }
    }
  };

  const handleCreateAlbum = () => {
    if (newAlbumName.trim() !== '') {
      onCreateAlbum(newAlbumName.trim());
      setNewAlbumName('');
    }
  };

  const handleDeleteConfirmation = async () => {
    if (deleteDialogOpen) {
      handleDeleteAlbum(deleteDialogOpen, () => setDeleteDialogOpen(null))
    }
  }

  return (
    <>
      <Select value={selectedAlbum?._id} onValueChange={handleSelect}>
        <SelectTrigger className="w-[240px]">
          <SelectValue placeholder="Select album" />
        </SelectTrigger>
        <SelectContent>
          <div className='flex items-center justify-between w-full pr-[6px]'>
            <SelectItem value="create">Create Album</SelectItem>
            <PlusIcon size={17} strokeOpacity={.8}/>
          </div>
          {albums?.map((album) => {
            const showDelBtn = (album?.title !== 'all') && (selectedAlbum?._id !== album?._id);
            return (
              <div key={album._id} className='flex items-center justify-between w-full'>
                <SelectItem className='w-full' value={album._id}>
                  <span className='capitalize'>{album.title}</span>
                </SelectItem>
                {showDelBtn && (
                  <Button onClick={(e) => {
                    e.stopPropagation()
                    setDeleteDialogOpen(album?._id)
                  }} className='p-1 h-fit'>
                    <Trash2Icon strokeWidth={0.8} size={15} />
                  </Button>
                )}
              </div>

            )
          })}
        </SelectContent>
      </Select>

      <Dialog open={createAlbumOpen} onOpenChange={setCreateAlbumOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Album</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            <Input
              placeholder="Album name"
              value={newAlbumName}
              onChange={(e) => setNewAlbumName(e.target.value)}
            />
          </div>

          <DialogFooter className="mt-4">
            <CardWrapper className="w-fit">
              <Button
                disabled={!newAlbumName}
                onClick={handleCreateAlbum}
                className="w-full text-foreground hover:scale-110 transition-all duration-200"
              >
                {isLoading ? <div className='btn-loader' /> : "CREATE"}
              </Button>
            </CardWrapper>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialogPop
        open={!!deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(null)}
        title="Confirmation"
        description="Are you sure you want to Delete?"
        actionText="Delete"
        onConfirm={handleDeleteConfirmation}
        isLoading={isLoading}
      />
    </>
  );
});
