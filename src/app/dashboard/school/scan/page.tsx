"use client";

import React, { useState } from 'react';
import QRCodeScanner from '@/components/dashboard/QRCodeScanner';
import {getStudentByQRCode} from "@/app/services/schoolService";
import OrderReleaseModal from "@/app/modal/OrderReleaseModal";
import useOrderReleaseModal from "@/app/hooks/useOrderReleaseModal";


export default function Scan() {
    const [studentOrderedMeals, setStudentOrderedMeals] = useState< | null>(null);
    const [isScanning, setIsScanning] = useState(true); // State to control whether the scanner is shown
    const { onOpen, onClose } = useOrderReleaseModal();

    const handleScan = async (qrCode: string) => {
        try {
            if (!qrCode) {
                return;
            }
            const id = localStorage.getItem('id');
            const token = localStorage.getItem('token');
            const studentOrderedMeals = await getStudentByQRCode(id!, token!, qrCode);
            setStudentOrderedMeals(studentOrderedMeals);
            setIsScanning(false);
            onOpen();
        } catch (error) {
            console.error('Error fetching student data:', error);
        }
    };

    const handleModalClose = () => {
        setStudentOrderedMeals(null);
        setIsScanning(true);
        onClose();
    }

    const scannerContainerStyle: React.CSSProperties = {
        width: '100%', // Use 100% of the parent width
        maxWidth: '300px', // Maximum width for larger screens
        height: 'auto', // Maintain aspect ratio
        aspectRatio: '1 / 1', // Make it a square
        margin: '0 auto', // Center it horizontally
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <p>Scan QR code to release meal</p>
            {isScanning && (
                <div style={scannerContainerStyle}>
                    <QRCodeScanner onScan={handleScan} />
                </div>
            )}
            {studentOrderedMeals && (
                <OrderReleaseModal studentOrderedMeals={studentOrderedMeals} onCloseCallback={handleModalClose} />
            )}
        </div>
    );
};
