"use client";;
import { useState } from 'react';
import Loader from '@/components/common/Loader';
import GalleryCard from './GalleryCard';
import { mediaStore } from '@/store/useStore';
import Masonry from 'react-masonry-css';
const breakpointColumnsObj = {
  default: 4,
  1100: 3,
  700: 2,
  500: 1
};
const Gallery = ({ isLoading }: { isLoading: boolean }) => {
  const [selectedImage, setSelectImage] = useState<any>(null)
  const {images} = mediaStore(state =>  state)
  console.log(selectedImage)
  return (
    <section className=''>
      {isLoading ? <Loader /> : images && images?.length > 0 ?    <Masonry
                breakpointCols={breakpointColumnsObj}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
              >
        {images.map((image, idx) => {
          return (
            <GalleryCard
              key={idx}
              idx={idx}
              image={image}
              setSelectImage={setSelectImage}
            />
          )
        })}
        
        </Masonry>: 
      <div className='w-full aspect-video flex items-center justify-center'>
          <p className='text-lg text-muted-foreground font-normal'>No Image Available!</p>
      </div>
   }
      {/* <ImagePreviewDrawer onClose={() => setSelectImage(null)} image={selectedImage} /> */}
    </section>
  )
}

export default Gallery
