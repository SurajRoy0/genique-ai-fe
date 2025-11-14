"use client";
import React, { ReactNode } from 'react'
import { AppSidebar } from "@/components/ui/app-sidebar"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { StarIcon, ZapIcon } from 'lucide-react'
import { userStore } from '@/store/useStore';
import UserInfo from './UserInfo';
import { ShinyButton } from '../magicui/shiny-button';


const DashboardLayoutWrapper: React.FC<{ children: ReactNode }> = ({ children }) => {
    const userData: any = userStore((state) => state.user);
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset className='overflow-hidden'>
                <header className="flex h-16 shrink-0 items-center gap-2 w-full sm:pl-2 pr-5 sm:pr-8 shadow-xl border-b">
                    <div className="flex items-center gap-1 px-4 w-full">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="h-4 w-[2px] bg-foreground" />
                    </div>
                    <UserInfo user={userData} />
                    <ShinyButton className='px-2 py-[2px] rounded-lg'>
                        <div className='flex items-center gap-1'>
                            <StarIcon className='size-5 text-foreground' strokeWidth={1.2} />
                            <span className='text-xl text-primary'>
                                {userData?.credits}
                            </span>
                        </div>
                    </ShinyButton>
                    <ShinyButton className='px-2 py-[2px] rounded-lg'>
                        <div className='flex items-center gap-1'>
                            <ZapIcon className='size-5 text-foreground' strokeWidth={1.2} />
                            <span className='text-xl text-primary'>
                                {userData?.superCredits}
                            </span>
                        </div>
                    </ShinyButton>
                </header>

                <main style={{
                    maxHeight: "calc(100vh - 64px)"
                }} className="overflow-x-hidden overflow-y-auto pt-4 sm:pt-6 pb-10 sm:px-10 px-5">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}

export default DashboardLayoutWrapper