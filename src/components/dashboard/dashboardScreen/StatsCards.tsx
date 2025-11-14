import React from 'react';
import { ImageIcon, Layers2Icon, StarIcon, ZapIcon } from 'lucide-react';
import CardWrapper from '@/components/common/CardWrapper';

interface StatsCardProps {
    title: string;
    value: number;
    description: string;
    Icon: React.ElementType;
}



interface IStatsCardsProps {
    totalImages: number;
    totalModels: number; 
    totalCredits: number;
    totalSuperCredits: number;
}

const StatsCards: React.FC<IStatsCardsProps> = ({totalImages, totalModels, totalCredits, totalSuperCredits}) => {

    const cardsData: StatsCardProps[] = [
        {
            title: 'Total Images',
            value: totalImages || 0,
            description: 'Images generated so far',
            Icon: ImageIcon,
        },
        {
            title: 'Total Credits',
            value: totalCredits || 0,
            description: 'Available Credits for generate images',
            Icon: StarIcon,
        },
        {
            title: 'Total Models',
            value: totalModels || 0,
            description: 'Models Trained so far',
            Icon: Layers2Icon,
        },
        {
            title: 'Total Super Credits',
            value: totalSuperCredits || 0,
            description: 'Available Super Credits for train models',
            Icon: ZapIcon,
        },
    ];  

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg::grid-cols-3 xl:grid-cols-4 gap-6'>
            {cardsData.map((card, index) => (
                <CardWrapper key={index}>
                    <div className='p-5'>
                        <div className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <h5 className='text-lg font-semibold'>{card.title}</h5>
                            <card.Icon className='size-5' />
                        </div>
                        <div>
                            <div className='text-2xl font-bold'>{card?.value}</div>
                            <p className='text-sm'>{card.description}</p>
                        </div>
                    </div>

                </CardWrapper>
            ))}
        </div>
    );
};

export default StatsCards;
