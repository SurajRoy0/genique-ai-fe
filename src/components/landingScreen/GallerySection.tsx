import Image from 'next/image';
import gallery1 from "../../../public/hero-images/Charismatic Young Man with a Warm Smile and Stylish Tousled Hair.jpeg"
import gallery4 from "../../../public/hero-images/Confident Woman in Urban Setting.jpeg"
import gallery5 from "../../../public/hero-images/Futuristic Helmet Portrait.jpeg"
import gallery7 from "../../../public/hero-images/Futuristic Woman in Armor.jpeg"
import gallery8 from "../../../public/hero-images/Poised Elegance of a Young Professional.jpeg"
import image1 from "../../../public/avatars/AutumnTechFocus.jpeg"
import image3 from "../../../public/avatars/Radiant Comfort.jpeg"
import image5 from "../../../public/avatars/Golden Hour Contemplation.jpeg"
import LandingSectionWrapper from '../common/LandingSectionWrapper';

const GallerySection = () => {
  return (
    <LandingSectionWrapper
    btnText="PRICING"
    title="Choose the plan that fits your needs"
    subtitle="Chooses an affordable plan that is packed with the best features for engaging your audience, creating customer loyalty and driving sales."
    id={"gallery"}
    className='aspect-[4/8] md:aspect-[4/6] xl:aspect-video overflow-hidden'
>
        <div className="grid grid-cols-12 gap-4 h-full">

          {/* First Col */}
          <div className="col-span-6 xl:col-span-5 flex flex-col gap-4">
            <div className="h-[40%] grid grid-cols-3 gap-4">
              <div className="col-span-2 rounded-lg relative overflow-hidden group ">
                <Image src={gallery1} alt='img' priority fill className='h-full w-full object-cover' />
                {/* Content */}
                <div className='absolute bottom-0 right-0 left-0 text-start p-2 sm:p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>
                  <p className='text-foreground text-xs sm:text-sm md:text-md'>
                    Instantly transform your photos into high-quality, lifelike images with the power of AI.
                  </p>
                </div>
              </div>
              <div className="col-span-1 flex flex-col gap-4">
                <div className="h-[45%] rounded-lg relative overflow-hidden group hover:scale-125 z-20 transition-all duration-300 ease-in-out">
                  <Image src={image3} alt='img' priority fill className='h-full w-full object-cover' />
                  {/* Content */}
                  <div className='absolute bottom-0 right-0 left-0 text-start px-1 sm:px-2 lg:px-6 py-1 sm:py-2 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                    <p className='text-foreground text-[4px] sm:text-[11px] lg:text-sm leading-normal sm:leading-normal '>
                      Instantly transform your photos into high-quality, lifelike images with the power of AI.
                    </p>
                  </div>
                </div>
                <div className="h-[55%] rounded-lg  relative overflow-hidden group hover:scale-125 hover:z-20 transition-all duration-300 ease-in-out">
                  <Image src={image5} alt='img' priority fill className='h-full w-full object-cover' />
                  <div className='absolute bottom-0 right-0 left-0 text-start px-1 sm:px-2 lg:px-6 py-1 sm:py-2 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                    <p className='text-foreground text-[4px] sm:text-[11px] lg:text-sm leading-normal sm:leading-normal '>
                      Instantly transform your photos into high-quality, lifelike images with the power of AI.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[60%] rounded-lg relative overflow-hidden group">
              <Image src={gallery5} alt='img' priority fill className='h-full w-full object-cover' />

              {/* Content */}
              <div className='absolute bottom-0 right-0 left-0 text-start p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                <p className='text-foreground text-sm md:text-xl'>
                  Instantly transform your photos into high-quality, lifelike images with the power of AI.
                </p>
              </div>

            </div>
          </div>

          {/* Second Column */}
          <div className="col-span-6 xl:col-span-5 flex flex-col gap-4">
            <div className="h-[60%] rounded-lg relative overflow-hidden group">
              <Image src={gallery4} alt='img' priority fill className='h-full w-full object-cover' />

              {/* Content */}
              <div className='absolute bottom-0 right-0 left-0 text-start p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                <p className='text-foreground text-sm md:text-xl'>
                  Instantly transform your photos into high-quality, lifelike images with the power of AI.
                </p>
              </div>

            </div>
            <div className="h-[40%] rounded-lg relative overflow-hidden group">
              <Image src={image1} alt='img' priority fill className='h-full w-full object-cover' />

              {/* Content */}
              <div className='absolute bottom-0 right-0 left-0 text-start p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                <p className='text-foreground text-sm md:text-xl'>
                  Instantly transform your photos into high-quality, lifelike images with the power of AI.
                </p>
              </div>

            </div>
          </div>

          {/* Third Column */}
          <div className="col-span-12 xl:col-span-2 flex xl:flex-col gap-4">
            <div className="xl:h-[40%] h-full max-xl:w-1/2 rounded-lg relative overflow-hidden group">
              <Image src={gallery7} alt='img' priority fill className='h-full w-full object-cover' />
              {/* Content */}
              <div className='absolute bottom-0 right-0 left-0 text-start p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                <p className='text-foreground text-md'>
                  Instantly transform your photos into high-quality, lifelike images with the power of AI.
                </p>
              </div>

            </div>
            <div className="xl:h-[60%] h-full max-xl:w-1/2 rounded-lg relative overflow-hidden group">
              <Image src={gallery8} alt='img' priority fill className='h-full w-full object-cover' />
              {/* Content */}
              <div className='absolute bottom-0 right-0 left-0 text-start p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full 
              group-hover:translate-y-0 transition-transform duration-300 ease-in-out'>

                <p className='text-foreground text-md'>
                  Instantly transform your photos into high-quality, lifelike images with the power of AI.
                </p>
              </div>

            </div>
          </div>
        </div>
    </LandingSectionWrapper>
  );
};

export default GallerySection;
