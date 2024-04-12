"use client";
import useAllergenModal from "@/app/hooks/useAllergenModal";
import PageHeader from "@/components/dashboard/PageHeader";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { deleteAllergen, getAllAllergens} from "@/app/services/adminService";
import useAllergenModalEdit from "@/app/hooks/useAllergenModalEdit";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';

const AllergensTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/AllergensTable'),
    { ssr: false }
);

interface AllergenData {
    id: string,
    name: string,
}

interface AllergenRecord {
    name: string,
}

export default function Allergens() {
    const [dataRecords, setDataRecords] = useState<AllergenRecord[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [inputKey, setInputKey] = useState(Date.now());

    const allergenInfoModel = useAllergenModal();
    const allergenModalEdit = useAllergenModalEdit();

    const fetchData = async () => {
        const token = localStorage.getItem('token'); // Replace with actual key

        if (token) {
            getAllAllergens(token)
                .then((data: AllergenData[]) => {
                    console.log(data);

                    setDataRecords(
                        data.map((allergen: AllergenData) => ({
                            id: allergen.id,
                            name: allergen.name,
                        }))
                    );
                })
                .catch((error: Error) => console.error('Error fetching allergens:', error));
        }

    }

    useEffect(() => {
        fetchData();
    }, []);

    const dellAllergen = async () => {
        const token = localStorage.getItem('token');
        const allergenId = localStorage.getItem('allergenId');

        if (token && allergenId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete allergen?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteAllergen(token, allergenId);
                        toast.success(`Allergen ${allergenId} deleted from base`);
                        await fetchData();
                        console.log(data);
                    } catch (error) {
                        toast.error('Error deleting allergen')
                        console.error("Error deleting allergen:", error);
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
                <PageHeader name="Allergens"
                    description="Here you can oversee and manage all the allergens presented in the base. "
                    textColor="primary"
                    showStudentManagement={true}
                    addStudentAction={allergenInfoModel.onOpen}
                    actionUser="allergen"
                />
                <div className="card">
                    <div className="ms-3 me-3 mt-4">
                        <AllergensTableWithNoSSR
                            data={dataRecords}
                            editAction={allergenModalEdit.onOpen}
                            delAction={dellAllergen}
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}
