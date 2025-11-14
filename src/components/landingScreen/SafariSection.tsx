import React from 'react'
import LandingSectionWrapper from '../common/LandingSectionWrapper'
import HeroVideoDialog from '../magicui/hero-video-dialog'

const SafariSection = () => {
  return (
    <LandingSectionWrapper
      btnText="FEATURES"
      title=" Unlock Unlimited Possibilities with Genique AI"
      subtitle="Our platform offers a wide range of features designed to enhance your image creation experience. From easy-to-use editing tools to powerful AI-powered image generation, we have everything you need to bring your ideas to life."
      id={"features"}
    >
      <div className="relative">
          <HeroVideoDialog
            className='mx-auto max-w-4xl'
            animationStyle="top-in-bottom-out"
            videoSrc="/videos/text_video.mp4"
            thumbnailSrc="/image.png"
            thumbnailAlt="Hero Video"
          />
        </div>
    </LandingSectionWrapper>

  )
}

export default SafariSection