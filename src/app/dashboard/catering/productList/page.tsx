
"use client"
import ProductCard from "@/components/dashboard/ProductCard";
import React, {useEffect, useState} from "react";
import {deleteMeal, getMealsByCateringId} from "@/app/services/cateringService";
import PageHeader from "@/components/dashboard/PageHeader";
import {useRouter} from "next/navigation";
import useMealModal from "@/app/hooks/useMealModal";
import useMealEditModal from "@/app/hooks/useMealEditModal";
import {deleteStudent} from "@/app/services/schoolService";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import {Tooltip} from "react-bootstrap";
interface Ingredient {
    id: number;
    name: string;
    description: string;
    mealsIds: number[];
}

interface Allergen {
    id: number;
    name: string;
}

interface ProductData {
    id: number;
    name: string;
    description: string;
    imagePath: string;
    price: number;
    weight: number;
    calories: number;
    carbs: number;
    proteins: number;
    fats: number;
    fiber: number;
    ingredients: Ingredient[];
    allergens: Allergen[];
    ordersExist: boolean;
}


export default function ProductList() {
    const router = useRouter();
    const useMealChange = useMealModal();
    const useMealEditChange = useMealEditModal();
    const [products, setProducts] = useState<ProductData[]>([]);

    const fetchData = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');

        if (id && token) {
            getMealsByCateringId(id, token)
                .then((data: ProductData[]) => {
                    setProducts(data);
                    console.log(data);
                })
                .catch(error => console.error('Error fetching products:', error));
        }
    }
    useEffect(() => {
        fetchData()
    }, []);

    const dellMeal = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const mealId = localStorage.getItem('mealId');

        if (id && token && mealId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete meal ${mealId}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteMeal(id, token, mealId);
                        toast.success(`Meal ${mealId} deleted successfully`);
                        fetchData()
                        console.log(data);
                    } catch (error) {
                        toast.error('Error deleting meal');
                        console.error("Error deleting meal:", error);
                    }
                }
            });
        } else {
            console.error("ID or token is not valid");
            toast.error('ID or token is not valid');
        }
    };

    return (
        <div>
            <div className="container-fluid">
                <PageHeader name="Product List"
                            description="Here you can oversee and manage all your products. "
                            textColor="primary"
                            showManagement={true}
                            textManagement={"Create Product"}
                            addProductAction={useMealChange.onOpen}
                />
                <div className="row">
                    {products.map((product, index) => (
                        <div key={index} className="col-6">
                            <ProductCard
                                productName={product.name}
                                price={product.price}
                                imageUrl={product.imagePath}
                                weight={product.weight}
                                description={product.description}
                                allergens={product.allergens}
                                ingredients={product.ingredients}
                                calories={product.calories}
                                carbs={product.carbs}
                                protein={product.proteins}
                                fats={product.fats}
                                fiber={product.fiber}
                                index={product.id}
                                editAction={useMealEditChange.onOpen}
                                delAction={dellMeal}
                                ordersExist={product.ordersExist}
                                canBeEditedOrDeletedReason={true}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
