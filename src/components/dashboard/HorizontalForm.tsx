"use client";

import dynamic from 'next/dynamic';
import { useCallback, useMemo, useState } from 'react';
import {updateCateringProfile} from "@/app/services/cateringService";

interface HorizontalFormProps {
    address: string;
    phone: string;
    nip: string;
    isDisabled?: boolean;
    isLicense?: boolean;
    licenseValidDate?: string;
}

const HorizontalForm: React.FC<HorizontalFormProps> = ({ address, phone, nip, isDisabled, isLicense, licenseValidDate}) => {
    const MyMap = useMemo(() => dynamic(
        () => import('./MyMap'),
        {
            loading: () => <p>A map is loading</p>,
            ssr: false
        }
    ), [])

    // State hooks for each input
    const [addressValue, setAddressValue] = useState(address);
    const [phoneValue, setPhoneValue] = useState(phone);
    const [nipValue, setNipValue] = useState(nip);

    // Event handlers for each input
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => setAddressValue(e.target.value);
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => setPhoneValue(e.target.value);
    const handleNipChange = (e: React.ChangeEvent<HTMLInputElement>) => setNipValue(e.target.value);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const id = localStorage.getItem('id'); // Replace with your actual localStorage key
        const token = localStorage.getItem('token'); // Replace with your actual localStorage key

        if (id && token) {
            try {
                const response = await updateCateringProfile(id, token, {
                    // name, imagePath, email - these should be included if they are part of your form
                    address: addressValue,
                    phoneNumber: phoneValue,
                });

                // Handle response
                console.log('Profile updated successfully', response);

                // Reload the page
                window.location.reload();
            } catch (error) {
                console.error('Error updating profile', error);
            }
        }
    };

    return (
        <div className="col-lg-12 ">
            <div className="card">
                <div className="card-body">
                    <div className="row">
                        <div className=" col-xl-6  basic-form">
                            <form onSubmit={handleSubmit}>
                                <fieldset disabled={isDisabled}>
                                    <div className="row">
                                        <div className="mb-2 col-md-12">
                                            <label className="form-label">Adress</label>
                                            <input type="text" className="form-control" value={addressValue} onChange={handleAddressChange} />
                                        </div>
                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">Phone</label>
                                            <input type="tel" className="form-control" value={phoneValue} onChange={handlePhoneChange} />
                                        </div>
                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">NIP</label>
                                            <input type="text" className="form-control" value={nipValue} onChange={handleNipChange} disabled/>
                                        </div>
                                        {isLicense && (
                                            <div className="mb-3">
                                                <label htmlFor="formFile" className="form-label">License</label>
                                                <input className="form-control" type="file" id="formFile"/>
                                                <p className="mt-2 text-end">This license valid until: <span className='text-success'>{licenseValidDate}</span> </p>
                                            </div>
                                        )}
                                    </div>
                                    {!isDisabled && (
                                        <button type="submit" className="btn btn-primary">Save</button>
                                    )} 
                                </fieldset>
                            </form>
                        </div>
                        <div className=" col-xl-6 ">
                            <MyMap address={address} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HorizontalForm;
