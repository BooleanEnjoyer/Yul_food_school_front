"use client";
import useIngredientModal from "@/app/hooks/useIngredientModal";
import PageHeader from "@/components/dashboard/PageHeader";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { deleteIngredient, getAllIngredients} from "@/app/services/adminService";
import useIngredientModalEdit from "@/app/hooks/useIngredientModalEdit";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';

const IngredientsTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/IngredientsTable'),
    { ssr: false }
);

interface IngredientData {
    id: string,
    name: string,
    description: string
}

interface IngredientRecord {
    name: string,
    description: string
}

export default function Students() {
    const [dataRecords, setDataRecords] = useState<IngredientRecord[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [inputKey, setInputKey] = useState(Date.now());

    const ingredientInfoModel = useIngredientModal();
    const ingredientModalEdit = useIngredientModalEdit();

    const fetchData = async () => {
        const token = localStorage.getItem('token'); // Replace with actual key

        if (token) {
            getAllIngredients(token)
                .then((data: IngredientData[]) => {
                    console.log(data);

                    setDataRecords(
                        data.map((ingredient: IngredientData) => ({
                            id: ingredient.id,
                            name: ingredient.name,
                            description: ingredient.description,
                        }))
                    );
                })
                .catch((error: Error) => console.error('Error fetching ingredients:', error));
        }

    }

    useEffect(() => {
        fetchData();
    }, []);

    const dellIngredient = async () => {
        const token = localStorage.getItem('token');
        const ingredientId = localStorage.getItem('ingredientId');

        if (token && ingredientId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete ingredient?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteIngredient(token, ingredientId);
                        toast.success(`Ingredient ${ingredientId} deleted from base`);
                        await fetchData();
                        console.log(data);
                    } catch (error) {
                        toast.error('Error deleting ingredient')
                        console.error("Error deleting ingredient:", error);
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
                <PageHeader name="Ingredients"
                    description="Here you can oversee and manage all the ingredients presented in the base. "
                    textColor="primary"
                    showStudentManagement={true}
                    addStudentAction={ingredientInfoModel.onOpen}
                    actionUser="ingredient"
                />
                <div className="card">
                    <div className="ms-3 me-3 mt-4">
                        <IngredientsTableWithNoSSR
                            data={dataRecords}
                            delAction={dellIngredient}
                            editAction={ingredientModalEdit.onOpen}
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}
