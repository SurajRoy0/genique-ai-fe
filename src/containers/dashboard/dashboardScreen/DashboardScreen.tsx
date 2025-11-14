"use client"
import QuickActions from '@/components/dashboard/dashboardScreen/QuickActions'
import RecentImages from '@/components/dashboard/dashboardScreen/RecentImages'
import RecentModels from '@/components/dashboard/dashboardScreen/RecentModels'
import StatsCards from '@/components/dashboard/dashboardScreen/StatsCards'
import { mediaStore, modelStore, userStore } from '@/store/useStore'
import React from 'react'

const DashboardScreen = () => {
  const { totalImages} = mediaStore(state =>  state)
  const {models, totalModels} = modelStore(state =>  state)
  const {user} = userStore(state =>  state)
  return (  
    <section className="container mx-auto flex-1 space-y-6">
      <StatsCards 
        totalImages={totalImages} 
        totalModels={totalModels} 
        totalCredits= {user?.credits as number}
        totalSuperCredits= {user?.superCredits as number}
      />
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="w-full xl:col-span-3 order-2 xl:order-1">
          <RecentImages />
        </div>
        <div className="w-full xl:col-span-1 space-y-6 order-1 xl:order-2">
          <QuickActions />
          <RecentModels recentModels={models} />
        </div>
      </div>

    </section>
  )
}

export default DashboardScreen