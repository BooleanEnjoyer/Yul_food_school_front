"use client";
import useCateringModal from "@/app/hooks/useCateringModal";
import PageHeader from "@/components/dashboard/PageHeader";
import {useCallback, useEffect, useRef, useState} from "react";
import dynamic from "next/dynamic";
import {deleteSchool, getAllSchools} from "@/app/services/adminService";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';
import useSchoolModal from "@/app/hooks/useSchoolModal";
import useSchoolModalEdit from "@/app/hooks/useSchoolModalEdit";

const SchoolsTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/SchoolsTable'),
    {ssr: false}
);

interface SchoolData {
    id: number;
    taxpayerId: string;
    name: string;
    image: string;
    email: string;
    address: string;
    phoneNumber: string;
    enabled: string;
}

interface SchoolRecord {
    taxpayerId: string;
    name: string;
    image: string;
    email: string;
    address: string;
    phoneNumber: string;
}

export default function Students() {
    const [dataRecords, setDataRecords] = useState<SchoolRecord[]>([]);

    const schoolInfoModel = useSchoolModal();
    const schoolModalEdit = useSchoolModalEdit();

    const fetchData = async () => {
        const token = localStorage.getItem('token'); // Replace with actual key

        if (token) {
            getAllSchools(token)
                .then((data: SchoolData[]) => { // Annotate the response data with the StudentData[] type
                    console.log(data)
                    setDataRecords(data.map((school: SchoolData) => ({
                        id: school.id,
                        name: school.name,
                        image: school.image,
                        email: school.email,
                        taxpayerId: school.taxpayerId,
                        phoneNumber: school.phoneNumber,
                        address: school.address,
                        enabled: school.enabled
                    })));
                })
                .catch(error => console.error('Error fetching schools:', error));
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    const dellSchool = async () => {
        const token = localStorage.getItem('token');
        const schoolId = localStorage.getItem('schoolId');

        if (token && schoolId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete school?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteSchool(token, schoolId);
                        toast.success(`School ${schoolId} deleted from base`);
                        await fetchData();
                        console.log(data);
                    } catch (error) {
                        toast.error('Error deleting school')
                        console.error("Error deleting school:", error);
                    }
                }
            });
        } else {
            toast.error('ID or token is not valid')
            console.error("ID or token is not valid");
        }
    };

    return (
        <div>

            <div className="container-fluid">
                <PageHeader name="Schools"
                            description="Here you can oversee and manage all the school presented in the base. "
                            textColor="primary"
                            showStudentManagement={true}
                            addStudentAction={schoolInfoModel.onOpen}
                            actionUser="school"
                />
                <div className="card">
                    <div className="ms-3 me-3 mt-4">
                        <SchoolsTableWithNoSSR
                            data={dataRecords}
                            editAction={schoolModalEdit.onOpen}
                            delAction={dellSchool}
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}
