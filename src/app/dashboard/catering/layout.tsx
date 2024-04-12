'use client'

import React, { useEffect, useState, useLayoutEffect } from 'react';
import Navbar from "@/components/layout/Navbar";
// import CateringSidebar from "@/components/layout/CateringSidebar";
import {useRouter} from "next/navigation";
import $ from 'jquery';
import dynamic from "next/dynamic";
const CateringSidebar = dynamic(
    () => import('@/components/layout/CateringSidebar'),
    { ssr: false }
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const [hasAccess, setHasAccess] = useState(true);
    const router = useRouter();
    const [isSidebarVisible, setSidebarVisibility] = useState(true);

    useEffect(() => {
        const role = localStorage.getItem('role');

        if (role !== 'CATERING') {
            setHasAccess(false);

            router.push('/no-access');
        }
    }, [router]);

    useLayoutEffect(() => {
        const handleResize = () => {
            setSidebarVisibility(window.innerWidth >= 768);
        };
        handleResize();
        $(window).on('resize', handleResize);
        return () => {
            $(window).off('resize', handleResize);
        };
    }, []);

    const toggleSidebar = () => {
        setSidebarVisibility(!isSidebarVisible);
    };

    return (
        <div className="h-100">
            {hasAccess && (
                <>
                    <Navbar onButtonClick={toggleSidebar}/>
                    <div className="d-flex h-100">
                        <CateringSidebar isVisible={isSidebarVisible}/>
                        <div className="w-100 content">
                            {children}
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
