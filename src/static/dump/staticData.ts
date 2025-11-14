import image1 from "../../../public/avatars/AutumnTechFocus.jpeg"
import image2 from "../../../public/avatars/Casual Creative Professional.jpeg"
import image3 from "../../../public/avatars/Radiant Comfort.jpeg"
import image4 from "../../../public/avatars/Relaxed Bearded Man with Tattoo at Cozy Cafe.jpeg"
import image5 from "../../../public/avatars/Golden Hour Contemplation.jpeg"
import image6 from "../../../public/avatars/Portrait of a Woman in Rust-Colored Top.jpeg"


export const generatedImagePreviewDummy: any[] = [
  {
    url: image6,
    alt: 'Image four'
  },
  {
    url: image1,
    alt: 'Image one'
  },
  {
    url: image6,
    alt: 'Image four'
  },
  {
    url: image2,
    alt: 'Image two'
  },
  {
    url: image3,
    alt: 'Image three'
  },
  {
    url: image4,
    alt: 'Image four'
  },
  {
    url: image5,
    alt: 'Image four'
  },
  
]


import gallery1 from "../../../public/hero-images/Charismatic Young Man with a Warm Smile and Stylish Tousled Hair.jpeg"
import gallery2 from "../../../public/hero-images/Confident Businesswoman on Turquoise Backdrop.jpeg"
import gallery3 from "../../../public/hero-images/Confident Woman in Red Outfit.jpeg"
import gallery4 from "../../../public/hero-images/Confident Woman in Urban Setting.jpeg"
import gallery5 from "../../../public/hero-images/Futuristic Helmet Portrait.jpeg"
import gallery7 from "../../../public/hero-images/Futuristic Woman in Armor.jpeg"
import gallery6 from "../../../public/hero-images/Man in Brown Suit.jpeg"
import gallery8 from "../../../public/hero-images/Poised Elegance of a Young Professional.jpeg"
import gallery9 from "../../../public/hero-images/Professional Business Portrait.jpeg"
import gallery10 from "../../../public/hero-images/Professional Woman in Navy Blue Suit.jpeg"
import gallery11 from "../../../public/hero-images/Sophisticated Businessman Portrait.jpeg"

export const galleryImages = [
  { url: gallery1, alt: 'Charismatic Young Man with a Warm Smile' },
  { url: image1, alt: 'Image one' },
  { url: gallery2, alt: 'Confident Businesswoman on Turquoise Backdrop' },
  { url: gallery3, alt: 'Confident Woman in Red Outfit' },
  { url: gallery4, alt: 'Confident Woman in Urban Setting' },
  { url: gallery5, alt: 'Futuristic Helmet Portrait' },
  { url: image2, alt: 'Image two' },
  { url: gallery6, alt: 'Man in Brown Suit' },
  { url: image3, alt: 'Image three' },
  { url: gallery7, alt: 'Futuristic Woman in Armor' },
  { url: gallery8, alt: 'Poised Elegance of a Young Professional' },
  { url: image4, alt: 'Image four' },
  { url: gallery9, alt: 'Professional Business Portrait' },
  { url: gallery10, alt: 'Professional Woman in Navy Blue Suit' },
  { url: gallery11, alt: 'Sophisticated Businessman Portrait' },
];

export interface IPricingData {
  monthly: IPricingPlan[];
  yearly: IPricingPlan[];
}

export interface IPricingPlan {
  name: string;
  price: number;
  price_interval: "month" | "year";
  description: string;
  features: string[];
  most_popular?: boolean; 
}

export const pricingData: IPricingData = {
  "monthly": [
    {
      "name": "Hobby",
      "price": 15,
      "price_interval": "month",
      "description": "Essentials to kickstart your AI image creation journey, perfect for exploring creativity.",
      "features": [
        "1 trained model",
        "100 images per month",
        "Basic analytics",
        "Community support",
        "Creative resources"
      ]
    },
    {
      "name": "Pro",
      "price": 30,
      "price_interval": "month",
      "description": "A plan designed for artists and professionals to elevate their creative projects.",
      "features": [
        "2 trained models",
        "300 images per month",
        "Advanced analytics",
        "Priority support",
        "Collaboration tools"
      ],
      "most_popular": true
    },
    {
      "name": "Enterprise",
      "price": 60,
      "price_interval": "month",
      "description": "Tailored for businesses and advanced creators looking to make an impact.",
      "features": [
        "5 trained models",
        "Unlimited images",
        "In-depth analytics",
        "1-hour dedicated support response time",
        "Custom integrations"
      ]
    }
  ],
  "yearly": [
    {
      "name": "Hobby",
      "price": 150,
      "price_interval": "year",
      "description": "Essentials to kickstart your AI image creation journey, perfect for exploring creativity.",
      "features": [
        "1 trained model",
        "100 images per month",
        "Basic analytics",
        "Community support",
        "Creative resources"
      ]
    },
    {
      "name": "Pro",
      "price": 300,
      "price_interval": "year",
      "description": "A plan designed for artists and professionals to elevate their creative projects.",
      "features": [
        "2 trained models",
        "300 images per month",
        "Advanced analytics",
        "Priority support",
        "Collaboration tools"
      ],
      "most_popular": true
    },
    {
      "name": "Enterprise",
      "price": 600,
      "price_interval": "year",
      "description": "Tailored for businesses and advanced creators looking to make an impact.",
      "features": [
        "5 trained models",
        "Unlimited images",
        "In-depth analytics",
        "1-hour dedicated support response time",
        "Custom integrations"
      ]
    }
  ]
};

export const user = {
    name: "Alex",
    email: "alex@example.com",
    avatar: "/avatars/Casual Creative Professional.jpeg",
}

export const models = [
  {
    id: 1,
    model_name: "Model A",
    gender: "Male",
    training_status: "Completed",
  },
  {
    id: 2,
    model_name: "Model B",
    gender: "Female",
    training_status: "In Progress",
  },
  {
    id: 3,
    model_name: "Model C",
    gender: "Other",
    training_status: "Cancelled",
  },
];

import image7 from "../../../public/hero-images/Confident Woman in Red Outfit.jpeg"
import { StaticImageData } from "next/image";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: StaticImageData;
  date: string;
  author: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
}


export const blogPosts:BlogPost[] = [
  {
    slug: "prompt-writing-basics-for-ai-photo-generation",
    title: "Prompt Writing Basics for AI Photo Generation",
    excerpt:
      "New to AI photo generation? Start here. Learn the fundamentals of writing effective prompts to get realistic and creative images.",
    coverImage: image1,
    date: "2025-04-10",
    author: "Admin",
    category: "Tutorials",
    tags: ["prompt", "ai", "photo generation"],
    seoTitle: "Prompt Writing Basics for AI Photo Generation | YourSiteName",
    seoDescription:
      "Beginner's guide to writing effective prompts for generating high-quality AI images. Learn how to turn words into stunning visuals.",
  },
  {
    slug: "advanced-prompts-for-stylized-ai-portraits",
    title: "Advanced Prompts for Stylized AI Portraits",
    excerpt:
      "Want cinematic, fantasy, or fashion-style AI photos? Learn how to craft powerful prompts that produce highly stylized portraits.",
    coverImage: image7,
    date: "2025-04-12",
    author: "Admin",
    category: "How-To",
    tags: ["prompt", "stylized", "portrait"],
    seoTitle: "Advanced Prompts for Stylized AI Portraits | YourSiteName",
    seoDescription:
      "Master advanced prompt techniques to generate unique, stylized AI portraits. Includes examples for fantasy, cinematic, and more.",
  },
  {
    slug: "best-prompts-to-train-your-personal-model",
    title: "Best Prompts to Train Your Personal Model",
    excerpt:
      "Training your own AI model? Here’s how to write prompts that align with your personal image style and help your model perform better.",
    coverImage: image7,
    date: "2025-04-14",
    author: "Admin",
    category: "Product Updates",
    tags: ["training", "prompt", "custom model"],
    seoTitle: "Best Prompts to Train Your Personal Model | YourSiteName",
    seoDescription:
      "Learn how to create smart, descriptive prompts that enhance your AI model training results. Ideal for custom photo generation.",
  },
  {
    slug: "prompt-engineering-for-ai-photo-tools",
    title: "Prompt Engineering for AI Photo Tools",
    excerpt:
      "Discover how prompt engineering works and how it applies to AI image generators like Flux-Dev and Flux-Snell. Bonus: prompt templates!",
    coverImage: image7,
    date: "2025-04-17",
    author: "Admin",
    category: "AI News",
    tags: ["prompt engineering", "ai tools", "flux-dev", "flux-snell"],
    seoTitle: "Prompt Engineering for AI Photo Tools | YourSiteName",
    seoDescription:
      "Explore prompt engineering strategies for getting optimal results from tools like Flux-Dev and Flux-Snell. Includes real examples.",
  },
];


