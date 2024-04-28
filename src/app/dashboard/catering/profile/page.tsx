"use client";

import HorizontalForm from "@/components/dashboard/HorizontalForm";
import PageHeader from "@/components/dashboard/PageHeader";
import ProfileCard from "@/components/dashboard/ProfileCard";
import {useEffect, useState} from "react";
import {getCateringProfile} from "@/app/services/cateringService";

interface ProfileProps {
    address: string;
    imagePath: string;
    phoneNumber: string;
    taxpayerId: string;
    name: string;
    email: string;
}

export default function Profile() {
    const [profileData, setProfileData] = useState<ProfileProps | null>(null);

    useEffect(() => {
        // Replace 'yourLocalStorageIdKey' and 'yourLocalStorageTokenKey' with your actual localStorage keys
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');

        if (id && token) {
            getCateringProfile(id, token)
                .then(data => {
                    console.log(data)
                    setProfileData(data)
                })
                .catch(error => console.error('Fetching profile failed:', error));
        }

    }, []);
  return (
    <div>
        <PageHeader
            name="Profile"
            description="Welcome! It is your Catering Management Profile."
            textColor="black" />
        <ProfileCard
            img={profileData?.imagePath}
            profileName={profileData?.name ?? "Loading..."}
            profileType="Catering"
            email={profileData?.email ?? "Loading..."} />
        <div className="row">
            {profileData && (
                <HorizontalForm
                    address={profileData.address}
                    phone={profileData.phoneNumber}
                    nip={profileData.taxpayerId}/>
            )}
        </div>
    </div>
  )
}
