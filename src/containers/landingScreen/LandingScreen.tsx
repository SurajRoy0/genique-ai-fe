import PricingSection from '@/components/dashboard/billingScreen/PricingSection'
import ActionSection from '@/components/landingScreen/ActionSection'
import SafariSection from '@/components/landingScreen/SafariSection'
import FaqSection from '@/components/landingScreen/FaqSection'
import FeatureSection from '@/components/landingScreen/FeatureSection'
import React from 'react'
import GallerySection from '@/components/landingScreen/GallerySection'
import HeroSection from '@/components/landingScreen/HeroSection'
import BlogsSection from '@/components/blogsScreen/BlogsSection'

const LandingScreen = () => {
    return (
        <main className="">
        {/* 1. Hero Section — first impression */}
        <HeroSection />

        <div className="px-5">
          {/* 2. Features — what makes your tool great */}
          <FeatureSection /> 
      
          {/* 3. Safari / How It Works — give users a quick visual walkthrough */}
          <SafariSection />
      
          {/* 4. Gallery — showcase real results (trust + inspiration) */}
          <GallerySection />
      
          {/* 5. Blogs — educate, SEO value, build credibility */}
          <BlogsSection />
      
          {/* 6. Pricing — once users are interested */}
          <PricingSection />
      
          {/* 7. FAQ — handle objections, support trust */}
          <FaqSection />
      
          {/* 8. Final CTA — nudge them to take action */}
          <ActionSection />
        </div>
      </main>
      
    )
}

export default LandingScreen