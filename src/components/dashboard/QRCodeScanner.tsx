import React from 'react';
import { QrScanner } from '@yudiel/react-qr-scanner';
import { CSSProperties } from "react";
import { throttle } from 'lodash';
import toast from "react-hot-toast";

interface QRCodeScannerProps {
    onScan: (data: string) => void;
}

const QRCodeScanner: React.FC<QRCodeScannerProps> = ({ onScan }) => {

    const throttledOnScan = React.useMemo(() => throttle((data: string) => {
        if (validateQRCode(data)) {
            onScan(data);
        }
        else {
            toast.error("Invalid QR code. Please try again.");
        }
    }, 1000), [onScan]);

    const validateQRCode = (data: string) => {
        if (!lengthChecks(data)) {
            return false;
        }
        if (!checksumValidation(data)) {
            return false;
        }
        if (!numericChecks(data)) {
            return false;
        }
        return true;
    };

    const throttledOnError = React.useMemo(() => throttle((error: Error) => {
        onError(error);
    }
    , 5000), []);

    const onError = (error: Error) => {
        // if error cause is not found camera, show toast
        if (error.name !== 'NotAllowedError') {
            return;
        }
        toast.error("Could not open camera. Please allow camera access and reload the page.");
    }

    const lengthChecks = (data: string) => {
        return data.length === 66 ;
    };

    const numericChecks = (data: string) => {
        // Check numeric content
        return /^[0-9]+$/.test(data);
    };

    const checksumValidation = (data: string) => {
        const dataPart = data.substring(0, 64);
        const checksumPart = data.substring(64);

        return checksumPart === calculateChecksum(dataPart);
    };

    const calculateChecksum = (data: string) => {
        let checksum = 0;
        for (let i = 0; i < data.length; i++) {
            checksum += data.charCodeAt(i);
        }
        return (checksum % 100).toString().padStart(2, '0');
    };


    const containerStyle: CSSProperties = {
        margin: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const videoStyle: CSSProperties = {
        objectFit: 'cover',
        width: '100%',
        height: '100%',
    };

    return (
        <div>
            <QrScanner
                onDecode={(result) => throttledOnScan(result)}
                onError={(error) => throttledOnError(error)}
                constraints={{facingMode: 'environment'}}
                containerStyle={containerStyle}
                videoStyle={videoStyle}
                scanDelay={300}
            />
        </div>
    );
};

export default QRCodeScanner;
