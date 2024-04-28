"use client"
import ProductCard from "@/components/dashboard/ProductCard";
import {useEffect, useState} from "react";
import {deleteMeal, deleteMenu, getMealsByCateringId, getMenuByCateringId} from "@/app/services/cateringService";
import PageHeader from "@/components/dashboard/PageHeader";
import {useRouter} from "next/navigation";
import useMealModal from "@/app/hooks/useMealModal";
import useMealEditModal from "@/app/hooks/useMealEditModal";
import {deleteStudent} from "@/app/services/schoolService";
import MenuCard from "@/components/dashboard/MenuCard";
import useMenuModal from "@/app/hooks/useMenuModal";
import useMenuEditModal from "@/app/hooks/useMenuEditModal";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

interface Meal {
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
    active: boolean;
}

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

interface MenuPosition {
    id: number;
    maxNumberOfMeals: number;
    meal: Meal;
    menuId: number;
}

interface MenuData {
    id: number;
    name: string;
    startDate: string;
    endDate: string;
    schools: { id: number; name: string }[];
    menuPosition: MenuPosition[];
    ordersExist: boolean;
}

export default function ProductList() {
    const router = useRouter();
    const [menus, setMenus] = useState<MenuData[]>([]);
    const useMenuChange = useMenuModal();
    const menuEditModal = useMenuEditModal();

    const fetchDate = () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token) {
            getMenuByCateringId(id, token)
                .then(data => setMenus(data))
                .catch(error => console.error("Error fetching menus: ", error));
        }
    }
    useEffect(() => {
        fetchDate()
    }, []);

    const dellMenu = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const menuId = localStorage.getItem('menuId');
        if (id && token && menuId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete menu ${menuId}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteMenu(id, token, menuId);
                        fetchDate()
                        toast.success("Menu deleted successfully")
                        console.log(data);
                    } catch (error) {
                        toast.error("Error fetching student data")
                        console.error("Error fetching student data:", error);
                    }
                }
            });
        } else {
            toast.error("id or token is not valid")
            console.error("id or token is not valid");
        }
    };

    return (
        <div>
            <div className="container-fluid">
                <PageHeader name="Menu List"
                            description="Here you can oversee and manage all your menu. "
                            textColor="primary"
                            showManagement={true}
                            textManagement={"Create Menu"}
                            addProductAction={useMenuChange.onOpen}
                />
                <div className="row">
                    {/*{products.map((product, index) => (*/}
                    {menus.map((menu, index) => (
                        <div className="col-6" key={index}>
                            <MenuCard
                                menuName={menu.name}
                                endDate={menu.endDate}
                                startDate={menu.startDate}
                                productList={menu.menuPosition.map(position => ({
                                    img: position.meal.imagePath,
                                    quantity: `${position.maxNumberOfMeals} pcs./day`,
                                    name: position.meal.name
                                }))}
                                index={menu.id}
                                editAction={menuEditModal.onOpen}
                                delAction={dellMenu}
                                ordersExist={menu.ordersExist}
                            />
                        </div>
                    ))}

                </div>
            </div>
        </div>
    )
}
