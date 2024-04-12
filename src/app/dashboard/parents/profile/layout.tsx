import ParentDataChangeModal from '@/app/modal/ParentDataChangeModal';
import StudentModalEdit from '@/app/modal/StudentModalEdit';
import ToasterProvider from "@/providers/ToastProvider";
import OrderConfirmModal from "@/app/modal/OrderConfirmModal";
import CheckoutModal from "@/app/modal/CheckoutModal";
import React from "react";

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <div>
            <ToasterProvider/>
            <OrderConfirmModal/>
            <CheckoutModal/>
            <StudentModalEdit/>
            <ParentDataChangeModal/>
            {children}
        </div>
    )
}
