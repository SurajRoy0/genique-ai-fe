"use client";
import { useState } from 'react';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { Label } from '../../ui/label'
import { Switch } from '../../ui/switch'
import { IPricingData, pricingData } from '@/static/dump/staticData'
import CardWrapper from '@/components/common/CardWrapper';
import PricingCardTwo from './PricingCardTow';

const PlanSummary = () => {
    const [subscription] = useState({ status: '', name: 'pro' })
    const [billingInterval, setBillingInterval] = useState<keyof IPricingData>('monthly')
    const [pricing] = useState<IPricingData>(pricingData)

    if (!subscription || subscription.status !== 'active') {
        return (
            <div>
                <CardWrapper>
                    <div className='p-6'>
                    <h3 className="pb-4 text-base font-semibold flex flex-wrap items-center gap-x-2">
                        <span>Plan Summary</span>
                        <Badge variant="secondary" className="bg-primary/10">No Active Plan</Badge>
                    </h3>
                    <div className='grid grid-cols-3'>
                        <div className=" col-span-full lg:col-span-2 space-y-6">
                            <div className="flex flex-col pr-12">
                                <div className='flex items-center justify-between flex-1 text-sm font-normal w-full pb-1'>
                                    <span className='font-normal text-muted-foreground'>
                                        Image Generation credits left
                                    </span>
                                    <span className='font-medium'>300 remaining</span>
                                </div>
                                <div className='mb-1 flex items-end'>
                                    <Progress value={30} className='w-full h-2' />
                                </div>
                            </div>
                            <div className="flex flex-col pr-12">
                                <div className='flex items-center justify-between flex-1 text-sm font-normal w-full pb-1'>
                                    <span className='font-normal text-muted-foreground'>
                                        Model training credits left
                                    </span>
                                    <span className='font-medium'>3 remaining</span>
                                </div>
                                <div className='mb-1 flex items-end'>
                                    <Progress value={3} className='w-full h-2' />
                                </div>
                            </div>
                        </div>
                        <div className='w-full space-y-3 max-lg:mt-10 max-lg:col-span-full'>
                            <div className='grid grid-cols-3'>
                                <p className='col-span-2 text-foreground text-md font-semibold'>Price/Month</p>
                                <p className='text-sm font-semibold text-muted-foreground'>$30</p>
                            </div>

                            <div className='grid grid-cols-3'>
                                <p className='col-span-2 text-foreground text-md font-semibold'>Included Credits</p>
                                <p className='text-sm font-semibold text-muted-foreground'>100 Credits</p>
                            </div>

                            <div className='grid grid-cols-3'>
                                <p className='col-span-2 text-foreground text-md font-semibold'>Renewal Date</p>
                                <p className='text-sm font-semibold text-muted-foreground'>12th June 2025</p>
                            </div>

                        </div>
                    </div>
                    </div>

                </CardWrapper>
                
                <hr className='w-full my-8' />
                <div className='flex items-start justify-between'>
                    <div className="">
                        <h1 className="capitalize text-2xl font-bold">
                            Choose the plan that fits your needs
                        </h1>
                        <p className="text-md text-muted-foreground max-w-3xl">
                            Chooses an affordable plan that is packed with the best features for engaging your audience, creating customer loyalty and driving sales.
                        </p>
                    </div>
                    <div className="flex justify-center items-center space-x-4">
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
                </div>

                <div className='grid grid-cols-3 place-items-center mx-auto gap-8 mt-12 px-20'>
                    {pricing[billingInterval].map((item, idx) => {
                        return (
                            <PricingCardTwo key={idx} item={item} billingInterval={billingInterval} />
                        );
                    })}
                </div>
            </div>
        );
    }
};

export default PlanSummary