"use client";
import { useState } from 'react';
import { Label } from '../../ui/label'
import { Switch } from '../../ui/switch'
import { IPricingData, pricingData } from '@/static/dump/staticData'
import PricingCard from './PricingCard'
import LandingSectionWrapper from '@/components/common/LandingSectionWrapper';

const PricingSection = () => {
    const [billingInterval, setBillingInterval] = useState<keyof IPricingData>('monthly')
    const [pricing] = useState<IPricingData>(pricingData)

    return (
        <LandingSectionWrapper
            btnText="PRICING"
            title="Choose the plan that fits your needs"
            subtitle="Chooses an affordable plan that is packed with the best features for engaging your audience, creating customer loyalty and driving sales."
            id={"pricing"}
            className='w-full container mx-auto flex flex-col items-center justify-center space-y-8 max-w-7xl'
        >
            <div className="flex justify-center items-center space-x-4 mb-8">
                <Label htmlFor="pricing-switch" className="font-semibold text-base">
                    Monthly
                </Label>
                <Switch
                    id="pricing-switch"
                    checked={billingInterval === "yearly"}
                    onCheckedChange={(checked) => setBillingInterval(checked ? "yearly" : "monthly")}
                />
                <Label htmlFor="pricing-switch" className="font-semibold text-base">
                    Yearly
                </Label>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 place-items-center mx-auto space-y-8 md:gap-8 lg:max-w-4xl xl:max-w-none'>
                {pricing[billingInterval].map((item, idx) => {
                    return (
                        <PricingCard key={idx} item={item} billingInterval={billingInterval} />
                    );
                })}
            </div>
        </LandingSectionWrapper>
    )
}

export default PricingSection