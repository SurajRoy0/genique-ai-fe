"use client";;
import CardWrapper from '@/components/common/CardWrapper'
import ThemeSwitcher from '@/components/common/ThemeSwitcher'
import ProfileSettings from '@/components/dashboard/settings/ProfileSettings'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const SettingsScreen = () => {
  return (
    <section className='container mx-auto'>
      <div className='flex items-start justify-between '>
        <div>
          <h1 className='text-xl font-semibold'>My Account</h1>
          <p className='text-muted-foreground mb-6 '>Manage your account settings & preferences</p>
        </div>
       <ThemeSwitcher/>
      </div>
      <div className='grid grid-cols-6 gap-5'>
        <div className='col-span-4'>
          <ProfileSettings />
        </div>
        <div className='col-span-2'>
        <CardWrapper className='h-full' innerClassName='h-full'>
          <div className="p-6 h-full">
            <h3 className="pb-4 text-base font-semibold flex flex-wrap items-center gap-x-2">
              <span className='text-xl'>Plan Summary</span>
              <Badge variant="secondary" className="bg-primary/10">No Active Plan</Badge>
            </h3>
            <div className='space-y-6 mt-3'>
              <div className="space-y-6">
                <div className="flex flex-col">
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
                <div className="flex flex-col">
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
              <div className='space-y-3'>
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
        </div>
      </div>

    </section>
  )
}

export default SettingsScreen