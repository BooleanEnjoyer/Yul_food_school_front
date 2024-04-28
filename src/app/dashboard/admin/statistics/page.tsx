"use client";
import PageHeader from "@/components/dashboard/PageHeader";
import { useEffect, useState } from "react";
import { getAdminStats } from "@/app/services/adminService";
import AdminStats from "@/components/dashboard/AdminStats";

interface ProfileProps {
    usersCount: string,
  cateringsCount: string,
  schoolsCount: string,
  parentsCount: string,
  studentsCount: string,
  mealsCount: string,
  ingredientsCount: string,
  allergensCount: string,
  ordersInProgressCount: string,
  ordersCompletedCount: string,
  ordersTotalCount: string
}

// ...
export default function Profile() {
    const [profileData, setProfileData] = useState<ProfileProps | undefined>(undefined);

    useEffect(() => {
        const token = localStorage.getItem('token');

        if (token) {
            getAdminStats(token)
                .then(data => {
                    console.log(data);
                    setProfileData( data || {} ); // Ensure data is an array or use an empty array as a fallback
                })
                .catch(error => console.error('Fetching profile failed:', error));
        }
    }, []);

    return (
        <div>
            <PageHeader
                name="Statistics"
                description="Welcome! Here are some statistics provided from current system."
                textColor="black" />

<div className="col-12 row">
            {Object.keys(profileData || {}).map(key => (
                <AdminStats
                    key={key}
                    user={key}
                    count={profileData?.[key as keyof ProfileProps] || ""}
                />
            ))}
        </div>
        </div>
    );
}
