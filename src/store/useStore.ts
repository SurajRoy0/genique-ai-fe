import { IAlbum, IDashboardDetails, IImage, ITrainedModel, IUser } from '@/interfaces';
import { create } from 'zustand';

interface UserStore {
  user: IUser | null;
  setUser: (user: IUser) => void;
  resetUser: () => void;
}

export const userStore = create<UserStore>((set) => ({
  user: null,
  dashboardDetails:null,
  setUser: (user) => set({ user }),
  resetUser: () => set({ user: null }),
}));



interface GenerateState {
  generationLoading: boolean;
  images: Array<any>;
  error: null | string;
  setData: (images: Array<any>) => void;
  setGenerationLoading: (loading: boolean) => void;
  setError: (message: string) => void;
  reset: () => void;
}

export const generatedImageStore = create<GenerateState>((set) => ({
  generationLoading: false,
  images: [],
  error: null,

  setData: (images) => {
    set({
      images,
      generationLoading: false,
    });
  },

  setGenerationLoading: (generationLoading) => {
    set({ generationLoading });
  },

  setError: (message) => {
    set({
      error: message,
      images: [],
      generationLoading: false,
    });
  },

  reset: () => {
    set({
      generationLoading: false,
      images: [],
      error: null,
    });
  },
}));


interface MediaStore {
  images: Array<IImage>;
  totalImages: number;
  setImages: (images: Array<IImage> ) => void;
  setTotalImages: (totalImages: number) => void;
  resetImages: () => void;
}

export const mediaStore = create<MediaStore>((set) => ({
  images: [],
  totalImages: 0,
  setImages: (images ) => set({ images }),
  setTotalImages: (totalImages: number) => set({totalImages}),
  resetImages: () => set({ images: [] }),
}));

interface AlbumState {
  albums: IAlbum[];
  selectedAlbum: IAlbum | undefined;
  setAlbums: (albums: IAlbum[]) => void;
  setSelectedAlbum: (album: IAlbum) => void;
}

export const albumStore = create<AlbumState>((set) => ({
  albums: [],
  selectedAlbum: undefined,
  setAlbums: (albums) => set({ albums }),
  setSelectedAlbum: (album) => set({ selectedAlbum: album }),
}));


interface ModelState {
  models: ITrainedModel[];
  totalModels: number;
  selectedModel: ITrainedModel | undefined;
  setModels: (models: ITrainedModel[]) => void;
  setTotalModels: (totalModels: number) => void;
  setSelectedModel: (model: ITrainedModel) => void;
}

export const modelStore = create<ModelState>((set) => ({
  models: [],
  selectedModel: undefined,
  totalModels:0,
  setModels: (models) => set({ models }),
  setTotalModels: (totalModels: number) => set({totalModels}),
  setSelectedModel: (model) => set({ selectedModel: model }),
}));



