import "./globals.css"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/jquery.dataTables.min.css'
import 'bootstrap-select/dist/css/bootstrap-select.min.css'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import 'react-datepicker/dist/react-datepicker.css';
import '../styles/globals.scss';
import type {Metadata} from 'next'
import "@flaticon/flaticon-uicons/css/all/all.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NextTopLoader from "nextjs-toploader";
import React from "react";

const APP_NAME = "FoodSchool";
const APP_DEFAULT_TITLE = "FoodSchool";
const APP_TITLE_TEMPLATE = "%s - FoodSchool";
const APP_DESCRIPTION = "FoodSchool";

export const metadata: Metadata = {
    applicationName: APP_NAME,
    title: {
        default: APP_DEFAULT_TITLE,
        template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
    manifest: "/manifest.json",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {

    return (
        <html>
        <head>
            <link rel="stylesheet"
                  href="https://cdn.jsdelivr.net/npm/bootstrap-select@1.13.18/dist/css/bootstrap-select.min.css"/>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/metismenu/dist/metisMenu.min.css"/>
        </head>
        <body className='flex h-full flex-col'>
        <NextTopLoader
            color={'var(--primary)'}
            showSpinner={false}
        />
        {children}
        </body>
        </html>

    )
}
