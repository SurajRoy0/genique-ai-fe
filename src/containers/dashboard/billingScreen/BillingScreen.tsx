import CardWrapper from '@/components/common/CardWrapper'
import SectionWrapper from '@/components/common/SectionWrapper'
import PlanSummary from '@/components/dashboard/billingScreen/PlanSummary'
import { Button } from '@/components/ui/button'
import { Clock } from 'lucide-react';

const BillingScreen = () => {
    return (
        <SectionWrapper 
            title={`Subscription & Billing`} 
            description={`Manage your Subscription and Billing information.`}
            actionBtn={
                <CardWrapper className='w-fit'>
                    <Button className={`w-full text-foreground hover:scale-110 transition-all duration-200`}>BILLING HISTORY<Clock /></Button>
                </CardWrapper>
            }
        >
            <PlanSummary />
        </SectionWrapper>
    )
}

export default BillingScreen