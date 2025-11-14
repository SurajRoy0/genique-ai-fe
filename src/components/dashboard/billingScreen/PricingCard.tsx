"use client";;
import React from 'react';
import { Badge } from '../../ui/badge'
import Link from 'next/link'
import { Button } from '../../ui/button'
import { CheckIcon } from 'lucide-react'
import { IPricingPlan } from '@/static/dump/staticData';
import { NeonGradientCard } from '@/components/magicui/neon-gradient-card';

interface IPricingCardProps {
    item: IPricingPlan;
    billingInterval: string;
}

const PricingCard:React.FC<IPricingCardProps> = ({item, billingInterval}) => {
    return (
        item.most_popular ? (
            <NeonGradientCard>
                    <div className="p-6">
                        <h2 className="text-2xl leading-6 font-semibold text-foreground flex items-center justify-between">
                            <span className='text-gradient-custom'>
                            {item.name}
                            </span>
                            {item.most_popular ? (
                                <Badge className="border-border font-semibold">Most Popular</Badge>
                            ) : null}
                        </h2>
                        <p className="text-muted-foreground mt-4 text-sm">
                            {item.description}
                        </p>
                        <p className="mt-8">
                            <span className="text-4xl font-extrabold text-foreground text-gradient-custom">${item.price}</span>
                            <span className="text-base font-medium text-muted-foreground">/{billingInterval}</span>
                        </p>
                        <Link href="/auth?site=login">
                            <Button className="mt-8 w-full font-semibold bg-gradient-custom text-foreground" variant={item.most_popular ? "secondary" : "default"}>
                                Subscribe
                            </Button>
                        </Link>
                    </div>
                    <div className="pt-6 pb-8 px-6">
                        <h3 className="uppercase tracking-wide text-foreground font-medium text-sm">
                            What&apos;s included
                        </h3>
                        <ul className="mt-6 space-y-4">
                            {item.features.map((feature, index) => {
                                if (feature) {
                                    return (
                                        <li className="flex space-x-3" key={index}>
                                            <CheckIcon className="w-5 h-5 text-primary" />
                                            <span>{feature}</span>
                                        </li>
                                    );
                                }
                            })}
                        </ul>
                    </div>
            </NeonGradientCard>

        ) :
        <div className={"relative z-40 border bg-background/60 backdrop-blur-md rounded-xl shadow-xl border-border  h-fit divide-y shadow-purple-950 border-purple-900"}>
            <div className="p-6">
                <h2 className="text-2xl leading-6 font-semibold text-foreground flex items-center justify-between">
                    <span className='text-gradient-custom'>
                    {item.name}
                    </span>
                    {item.most_popular ? (
                        <Badge className="border-border font-semibold">Most Popular</Badge>
                    ) : null}
                </h2>
                <p className="text-muted-foreground mt-4 text-sm">
                    {item.description}
                </p>
                <p className="mt-8">
                    <span className="text-4xl font-extrabold text-foreground text-gradient-custom">${item.price}</span>
                    <span className="text-base font-medium text-muted-foreground">/{billingInterval}</span>
                </p>
                <Link href="/auth?site=login">
                    <Button className="mt-8 w-full font-semibold bg-gradient-custom text-foreground" variant={item.most_popular ? "secondary" : "default"}>
                        Subscribe
                    </Button>
                </Link>
            </div>
            <div className="pt-6 pb-8 px-6">
                <h3 className="uppercase tracking-wide text-foreground font-medium text-sm">
                    What&apos;s included
                </h3>
                <ul className="mt-6 space-y-4">
                    {item.features.map((feature, index) => {
                        if (feature) {
                            return (
                                <li className="flex space-x-3" key={index}>
                                    <CheckIcon className="w-5 h-5 text-primary" />
                                    <span>{feature}</span>
                                </li>
                            );
                        }
                    })}
                </ul>
            </div>
        </div>
    )
}

export default PricingCard