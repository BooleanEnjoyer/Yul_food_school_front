"use client";
import useSchoolDataChangeModal from "@/app/hooks/useSchoolDataChangeModal";
import HorizontalForm from "@/components/dashboard/HorizontalForm";
import PageHeader from "@/components/dashboard/PageHeader";
import ProfileCard from "@/components/dashboard/ProfileCard";
import {useEffect, useState} from "react";
import {getSchoolProfile} from "@/app/services/schoolService";

interface ProfileProps {
    address: string;
    phoneNumber: string;
    imagePath: string;
    taxpayerId: string;
    name: string;
    email: string;
}

export default function Profile() {
    // const schoolDataChangeModel = useSchoolDataChangeModal();
    const [profileData, setProfileData] = useState<ProfileProps | null>(null);
    const [name, setName]  = useState('');
    const [email, setEmail] = useState('')
    useEffect(() => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const nameItem = localStorage.getItem('name');
        const emailItem = localStorage.getItem('email');

        if(nameItem && emailItem)
        {
            setName(nameItem);
            setEmail(emailItem)
        }

        if (id && token) {
            getSchoolProfile(id, token)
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
                description="Welcome! It is your School Management Profile. "
                textColor="black"/>
            <ProfileCard
                img={profileData?.imagePath}
                profileName={name}
                profileType="School" email={email}/>
            <div className="row">
                {profileData && (
                    <HorizontalForm
                        address={profileData.address}
                        phone={profileData.phoneNumber}
                        nip={profileData.taxpayerId}
                        isDisabled={true}/>
                )}
            </div>
            {/*<button*/}
            {/*  type="submit"*/}
            {/*  className="btn btn-primary"*/}
            {/*  onClick={schoolDataChangeModel.onOpen}>Change School Data</button>*/}
        </div>
    )
}
