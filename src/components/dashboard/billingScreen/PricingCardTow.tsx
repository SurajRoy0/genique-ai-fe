"use client";;
import React from 'react';
import { Badge } from '../../ui/badge'
import { Button } from '../../ui/button'
import { MoveRightIcon } from 'lucide-react';
import { IPricingPlan } from '@/static/dump/staticData';
import CardWrapper from '@/components/common/CardWrapper';
import CardWrapperTwo from '@/components/common/CardWrapperTwo';

interface IPricingCardTwoProps {
    item: IPricingPlan;
    billingInterval: string;
}

const PricingCardTwo: React.FC<IPricingCardTwoProps> = ({ item, billingInterval }) => {
    return (
        <CardWrapperTwo >
            <div className="p-6">
                <h2 className="text-2xl leading-6 font-semibold text-foreground flex items-center gap-x-2">
                    <span className='text-foreground font-semibold flex items-center'>
                        {item.name}
                    </span>
                    {item.most_popular ? (
                        <Badge className="border-border font-semibold">Current Plan</Badge>
                    ) : null}
                </h2>
                <p className="text-muted-foreground mt-4 text-sm">
                    {item.description}
                </p>
                <p className="mt-8">
                    <span className="text-4xl font-extrabold text-foreground">${item.price}</span>
                    <span className="text-base font-medium text-muted-foreground">/{billingInterval}</span>
                </p>
                <CardWrapper className='mt-8'>
                    <Button className={`w-full text-foreground hover:scale-110 transition-all duration-200`}>{item.most_popular ? "SELECTED" : "UPGRADE"}<MoveRightIcon /></Button>
                </CardWrapper>
            </div>
        </CardWrapperTwo>
    )
}

export default PricingCardTwo