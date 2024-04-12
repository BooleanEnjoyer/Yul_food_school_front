"use client"
import {useEffect, useState} from 'react';
import PageHeader from "@/components/dashboard/PageHeader";
import ParentProfileCard from "@/components/dashboard/ParentProfileCard";
import ChildCard from "@/components/dashboard/ChildCard";

import axios, {AxiosError} from "axios";


type Parent = {
    id: number,
    enabled: boolean,
    phoneNumber: string,
    firstName: string,
    lastName: string,
    user: {
        id: number,
        email: string,
        firstName: string,
        lastName: string,
        role: string
    },
    students: Student[],
}
type StudentCard = {
    id: number,
    creationDate: string,
    expirationDate: string,
    secret: string,
    active: boolean
}
type Allergy = {
    id: number,
    name: string,
}
type Student = {
    id: number,
    personalIdNumber: string,
    firstName: string,
    lastName: string,
    dateOfBirth: string,
    parentId: number,
    allergens: Allergy[],
    enabled: boolean,
    schoolName: string,
    studentCard: StudentCard
}

export default function Profile() {
    const [parentData, setParentData] = useState<Parent | null>(null);
    useEffect(() => {

        const fetchData = async (parentId: number | null): Promise<void> => {
            try {
                const response = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/parent/${parentId}`,
                    {
                        headers: {
                            Authorization: 'Bearer ' + localStorage.getItem('token')
                        },
                    },
                );
                try {
                    console.log(localStorage.getItem('token'));
                    const parsedData: Parent = JSON.parse(JSON.stringify(response.data));
                    setParentData(parsedData);
                    console.log(parsedData);
                } catch (error) {
                    console.error('Error parsing JSON:', error);
                }
                //console.log(parsedData);
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    // Axios error (e.g., non-2xx status code)
                    const axiosError: AxiosError = error;
                    if (axiosError.response) {
                        // Server responded with a non-2xx status code
                        console.error('Request failed with status code:', axiosError.response.status);
                        console.error('Response data:', axiosError.response.data);
                    } else {
                        // No response received
                        console.error('No response received');
                    }
                } else {
                    // Other types of errors (e.g., network error)
                    console.error('Error:', (error as Error).message);
                }
            }
        }
        const parentIdString: string | null = localStorage.getItem('id');
        const parentId: number | null = parentIdString ? parseInt(parentIdString) : null;

        if (parentId !== null) {
            fetchData(parentId);
        }
    }, []);
    return (
        <div>
            <PageHeader
                name="Profile"
                description="Welcome! It is your Parent Profile. "
                textColor="black"/>
            <ParentProfileCard
                firstName={parentData?.firstName || ""}
                lastName={parentData?.lastName || ""}
                phone={parentData?.phoneNumber || ""}
                email={parentData?.user.email || ""}
            />
            {parentData?.students && parentData.students.length > 0 ? (
                <div className="row">
                    {parentData.students.map((student) => (
                        <ChildCard
                            key={student.id}
                            id={student.id}
                            firstName={student.firstName}
                            lastName={student.lastName}
                            schoolName={student.schoolName}
                            dateOfBirth={student.dateOfBirth}
                            allergens={student.allergens}
                            childQR={student.studentCard?.secret || "no student card"}
                            dateQR={student.studentCard?.expirationDate || "no student card"}
                        />
                    ))}

                </div>
            ) : (
                <p>No kids found.</p>
            )}
        </div>

    )
}
