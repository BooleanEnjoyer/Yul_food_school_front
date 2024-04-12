"use client";
import useCateringModal from "@/app/hooks/useCateringModal";
import PageHeader from "@/components/dashboard/PageHeader";
import {useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { deleteCatering, getAllCaterings} from "@/app/services/adminService";
import useCateringModalEdit from "@/app/hooks/useCateringModalEdit";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';
import useConfigModal from "@/app/hooks/useConfigModal";

const CateringsTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/CateringsTable'),
    { ssr: false }
);

interface CateringData {
    id: number;
    taxpayerId: string;
    name: string;
    imagePath: string;
    email: string;
    address: string;
    phoneNumber: string;
    enabled: boolean;
}

interface CateringRecord {
    taxpayerId: string;
    name: string;
    imagePath: string;
    email: string;
    address: string;
    phoneNumber: string;
}


export default function Students() {
    const [dataRecords, setDataRecords] = useState<CateringRecord[]>([]);
    const cateringInfoModel = useCateringModal();
    const configEdit = useConfigModal();
    const cateringModalEdit = useCateringModalEdit();

    const fetchData = async () => {
        const token = localStorage.getItem('token'); // Replace with actual key

        if (token) {
            getAllCaterings(token)
                .then((data: CateringData[]) => { // Annotate the response data with the StudentData[] type
                    console.log(data)
                    setDataRecords(data.map((catering: CateringData) => ({
                        id: catering.id,
                        name: catering.name,
                        imagePath: catering.imagePath,
                        email: catering.email,
                        taxpayerId: catering.taxpayerId,
                        phoneNumber: catering.phoneNumber,
                        address: catering.address,
                        enabled: catering.enabled
                    })));
                })
                .catch(error => console.error('Error fetching caterings:', error));
        }
    }
    

    useEffect(() => {
        fetchData();
    }, []);

    const dellCatering = async () => {
        const token = localStorage.getItem('token');
        const cateringId = localStorage.getItem('cateringId');

        if (token && cateringId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete catering?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteCatering(token, cateringId);
                        toast.success(`Catering ${cateringId} deleted from base`);
                        await fetchData();
                        console.log(data);
                    } catch (error) {
                        toast.error('Error deleting catering')
                        console.error("Error deleting catering:", error);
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
                <PageHeader name="Caterings"
                    description="Here you can oversee and manage all the caterings presented in the base. "
                    textColor="primary"
                    showStudentManagement={true}
                    addStudentAction={cateringInfoModel.onOpen}
                    configAction={configEdit.onOpen}
                    ifConf={true}
                    actionUser="catering"
                />
                
                <div className="card">
                    <div className="ms-3 me-3 mt-4">
                        <CateringsTableWithNoSSR
                            data={dataRecords}
                            editAction={cateringModalEdit.onOpen}
                            delAction={dellCatering}
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}
