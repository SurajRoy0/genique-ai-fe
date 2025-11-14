import CardWrapper from '@/components/common/CardWrapper'
import SectionWrapper from '@/components/common/SectionWrapper'
import ConfigurationForm from '@/components/dashboard/generateImageScreen/ConfigurationForm'
import GeneratedImages from '@/components/dashboard/generateImageScreen/GeneratedImages'
import { Layers3 } from 'lucide-react'
import Link from 'next/link'

const GenerateImageScreen = () => {
  return (
    <SectionWrapper
      title={`Generate here`}
      description={`Manage your Subscription and Billing information.`}
      actionBtn={
        <CardWrapper className='w-fit'>
          <Link href={'/account/models'} className={`text-sm w-full text-foreground hover:scale-110 transition-all duration-200 px-5 py-2 flex items-center gap-2 font-normal`}>TRAIN NEW MODEL<Layers3 className='size-4' /></Link>
        </CardWrapper>
      }
    >
      {/* <hr className='w-full pb-9' /> */}
      <div className='w-full xl:grid grid-cols-3  gap-4 max-xl:space-y-4' >
        <GeneratedImages />
        <ConfigurationForm />
      </div >
    </SectionWrapper>
  )
}

export default GenerateImageScreen