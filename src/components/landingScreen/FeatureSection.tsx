import { ImageIcon, PackageIcon, PaletteIcon } from 'lucide-react';
import FeatureCard from './FeatureCard';
import LandingSectionWrapper from '../common/LandingSectionWrapper';


export const featureList = [
    {
        id: 1,
        title: "AI-Powered Photos",
        description: "Instantly transform your photos into high-quality, lifelike images with the power of AI. Whether you need fresh content for social media, professional shots for LinkedIn, or a fun set of images for personal project.",
        icon: <ImageIcon />
    },
    {
        id: 2,
        title: "Diverse Photo Packs at Your Fingertips",
        description: "Instantly transform your photos into high-quality, lifelike images with the power of AI. Whether you need fresh content for social media, professional shots for LinkedIn, or a fun set of images for personal project.",
        icon: <PackageIcon />
    },
    {
        id: 3,
        title: "Customizable Photo Generation",
        description: "Instantly transform your photos into high-quality, lifelike images with the power of AI. Whether you need fresh content for social media, professional shots for LinkedIn, or a fun set of images for personal project.",
        icon: <PaletteIcon />
    }
];

export const FeatureSection = () => {
    return (
        <LandingSectionWrapper
            btnText="FEATURES"
            title=" Unlock Unlimited Possibilities with Genique AI"
            subtitle="Our platform offers a wide range of features designed to enhance your image creation experience. From easy-to-use editing tools to powerful AI-powered image generation, we have everything you need to bring your ideas to life."
            id={"features"}
            className='container mx-auto grid lg:grid-cols-2 gap-8 relative'
        >
                <div className="flex flex-col max-lg:col-span-full justify-start items-start ">
                    {featureList.map(feature => {
                        return (
                            <div key={feature.title} className='flex items-start gap-4 rounded-lg p-12'>
                                <span className='p-2 rounded-md text-background bg-foreground'>
                                    {feature.icon}
                                </span>
                                <div>
                                    <h3 className='text-2xl font-medium'>{feature.title}</h3>
                                    <p className='text-base text-muted-foreground pt-2'>
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        )
                    })
                    }
                </div>
                <div className=''>
                    <FeatureCard />
                </div>
        </LandingSectionWrapper>
    )
}

export default FeatureSection;