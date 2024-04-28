'use client'

// import ParentSidebar from "@/components/layout/ParentSidebar"
import ParentNavbar from "@/components/layout/ParentNavbar"
import {useEffect, useState, useLayoutEffect } from "react";
import {useRouter} from "next/navigation";
import $ from 'jquery';
import dynamic from "next/dynamic";
const ParentSidebar = dynamic(
    () => import('@/components/layout/ParentSidebar'),
    { ssr: false }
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
            setSidebarVisibility(window.innerWidth >= 992);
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

        if (role !== 'PARENT') {
            setHasAccess(false);

            router.push('/no-access');
        }
    }, []);

    return (
      <div className="h-100">
          {hasAccess && (
              <> <ParentNavbar onButtonClick={toggleSidebar} />
                  <div className="d-flex h-100">
                      <ParentSidebar isVisible={isSidebarVisible}/>
                      <div className="w-100 content ms-md-5 mt-md-5 me-md-3">
                          {children}
                      </div>
                  </div>
              </> )}
      </div>
  )
}

         
            