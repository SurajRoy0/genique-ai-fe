"use client";
import React, { ReactNode, useEffect } from 'react'
import { Toaster } from '../ui/sonner'
import Navbar from './Navbar'
import Footer from './Footer'
import { usePathname } from 'next/navigation'
import { rehydrateUser } from '@/utils/userCookiesHandlers'
import { useMedia } from '@/hooks/useMedia';
import { useAlbum } from '@/hooks/useAlbum';
import { useModel } from '@/hooks/useModel';

const LayoutWrapper: React.FC<{ children: ReactNode }> = ({ children }) => {
    const pathname = usePathname()
    const hiddenRoutes = ['/account', '/auth'];
    const shouldShowLayout = !hiddenRoutes.some((route) => pathname.startsWith(route));
    const {fetchAlbums} = useAlbum()
    const {fetchModels} = useModel()
    const {fetchImages} = useMedia();

    useEffect(() => {
        if(pathname.includes('account')) {
            fetchAlbums();
            fetchModels();
            fetchImages();
        }
        rehydrateUser();
    }, [pathname]);

    return (
        <>
            {shouldShowLayout && <Navbar />}
            {children}
            {shouldShowLayout && <Footer />}
            <Toaster />
        </>
    );
}

export default LayoutWrapper;
