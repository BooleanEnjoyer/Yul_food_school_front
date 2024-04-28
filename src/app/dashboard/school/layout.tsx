'use client'

import Navbar from "@/components/layout/Navbar"

// import SchoolSidebar from "@/components/layout/SchoolSidebar"
import {useEffect, useState, useLayoutEffect} from "react";
import $ from 'jquery';
import {useRouter} from "next/navigation";
import dynamic from "next/dynamic";
const SchoolSidebar = dynamic(
    () => import('@/components/layout/SchoolSidebar'),
    {ssr: false}
);

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    const [hasAccess, setHasAccess] = useState(true);
    const router = useRouter();
    const [isSidebarVisible, setSidebarVisibility] = useState(true);

   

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
    useEffect(() => {
        const role = localStorage.getItem('role');

        if (role !== 'SCHOOL') {
            setHasAccess(false);

            router.push('/no-access');
        }
    }, []);
    return (
        <div className="h-100">
            {hasAccess && (
                <>
                    <Navbar onButtonClick={toggleSidebar}/>
                    <div className="d-flex h-100">
                        <SchoolSidebar isVisible={isSidebarVisible}/>
                        <div className="w-100 content ms-3 ms-md-5 mt-5 me-3">
                            {children}
                        </div>
                    </div>
                </>)}
        </div>
    )
}
