import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { IAlbum } from "@/interfaces";
import CommonButton from "@/components/common/CommonButton";

interface Props {
    open: boolean;
    onClose: () => void;
    albums: IAlbum[];
    imageAlbums: IAlbum[];
    selectedAlbumId?: string;
    setSelectedAlbumId: (id: string) => void;
    onConfirm: () => void;
    isInAlbum: boolean;
    isLoading?: boolean;
}

const AlbumSelectorDialog: React.FC<Props> = ({
    open,
    onClose,
    albums,
    selectedAlbumId,
    setSelectedAlbumId,
    onConfirm,
    isInAlbum,
    imageAlbums,
    isLoading
}) => {

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isInAlbum ? "Remove this image from the album?" : "Add this image to the album?"}</DialogTitle>
                </DialogHeader>
                {!isInAlbum && <Select value={selectedAlbumId} onValueChange={(value) => setSelectedAlbumId(value)}>
                    <SelectTrigger disabled={isInAlbum}>
                        <SelectValue placeholder="Select album" />
                    </SelectTrigger>
                    <SelectContent>
                        {albums.map((album) => {
                            const isDisabled = imageAlbums?.some(item => item?._id === album?._id)
                            return album.title !== "all" ? (
                                <SelectItem disabled={isDisabled} key={album._id} value={album._id}>
                                    {album.title}
                                </SelectItem>
                            ) : null
                        }
                        )}
                    </SelectContent>
                </Select>}
                <DialogFooter className="mt-4">
                    {isInAlbum && <Button  disabled={isLoading} className="bg-neutral-800" onClick={onClose}>
                        {"CANCEL"}
                    </Button>}
                    <CommonButton
                        cardStyles="w-fit"
                        disabled={!isInAlbum && !selectedAlbumId}
                        actionText={isInAlbum ? "REMOVE" : "ADD"}
                        isLoading={isLoading}
                        onClick={onConfirm}
                    />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AlbumSelectorDialog;
