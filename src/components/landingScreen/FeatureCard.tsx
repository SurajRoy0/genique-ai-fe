"use client";;
import { AnimatedList } from "@/components/magicui/animated-list";
import { cn } from "@/utils/helperFunctions";
import gallery1 from "../../../public/hero-images/Charismatic Young Man with a Warm Smile and Stylish Tousled Hair.jpeg"
import gallery4 from "../../../public/hero-images/Confident Woman in Urban Setting.jpeg"
import gallery5 from "../../../public/hero-images/Futuristic Helmet Portrait.jpeg"
import gallery7 from "../../../public/hero-images/Futuristic Woman in Armor.jpeg"
import Image, { StaticImageData } from "next/image";

interface Item {
  prompt: string;
  model: string;
  img: StaticImageData;
  color?: string;
}

let featureImages = [
  {
    prompt: "Portrait of a confident startup founder in vibrant lighting, hyper-realistic",
    model: "flex-dev",
    color: "#00C9A7",
    img: gallery1
  },
  {
    prompt: "Futuristic office with sleek AI gadgets, cinematic view, 4K detail",
    model: "flex-dev-v2",
    color: "#FFB800",
    img: gallery4
  },
  {
    prompt: "Creative workspace with vibrant color schemes, wide angle",
    model: "flux-dev",
    color: "#FF3D71",
    img: gallery5
  },
  {
    prompt: "Modern tech hub with developers collaborating, digital art style",
    model: "flux-dev-shnell",
    color: "#1E86FF",
    img: gallery7
  },
];



featureImages = Array.from({ length: 10 }, () => featureImages).flat();

const ImageCard = ({ model, prompt, color, img }: Item) => {
  return (
    <div
      className={cn(
        "relative mx-auto min-h-fit w-full max-w-[400px] cursor-pointer overflow-hidden rounded-2xl hover:scale-105 transition-transform duration-300 ease-in-out",
      )}
    >
      <Image src={img} alt={prompt} priority className="w-full aspect-square object-cover" />
    </div>
  );
};

function FeatureCard({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative my-10  h-[600px] w-full overflow-hidden",
        className,
      )}
    >
      <AnimatedList className="" >
        {featureImages.map((item, idx) => (
          <ImageCard {...item} key={idx} />
        ))}
      </AnimatedList>
    </div>
  );
}

export default FeatureCard;