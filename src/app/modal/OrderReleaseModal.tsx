'use client';
import React, {useState} from 'react';
import Modal from "./Modal";
import useOrderReleaseModal from "@/app/hooks/useOrderReleaseModal";
import ProductCard from "@/components/dashboard/ProductCard";
import MealOrderCard from "@/components/dashboard/MealOrderCard";
import {releaseMeals} from "@/app/services/schoolService";
import toast from "react-hot-toast";

// Import other necessary components and services

interface Allergen {
    id: number;
    name: string;
}

interface Ingredient {
    id: number;
    name: string;
    description: string;
}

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

interface MenuPosition {
    id: number;
    maxNumberOfMeals: number;
    meal: Meal;
    menuId: number;
}

interface PaymentPosition {
    id: number;
    price: number;
    paymentId: number;
    mealOrderId: number;
}

interface MealOrder {
    id: number;
    date: string;
    paymentPosition: PaymentPosition;
    orderState: string;
    menuPosition: MenuPosition;
    studentId: number;
}

interface StudentCard {
    id: number;
    creationDate: string;
    expirationDate: string;
    secret: string;
    active: boolean;
}

interface Student {
    id: number;
    personalIdNumber: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    parentId: number;
    allergens: Allergen[];
    enabled: boolean;
    schoolName: string;
    studentCard: StudentCard;
}

interface StudentOrderedMeals {
    student: Student;
    mealOrders: MealOrder[];
}

interface OrderReleaseModalProps {
    studentOrderedMeals: StudentOrderedMeals;
    onCloseCallback: () => void;
}


const OrderReleaseModal: React.FC<OrderReleaseModalProps> = ({studentOrderedMeals, onCloseCallback}) => {
    const {isOpen} = useOrderReleaseModal();
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMealOrders, setSelectedMealOrders] = useState<number[]>([]);

    const handleCheckboxChange = (mealOrderId: number, isChecked: boolean) => {
        setSelectedMealOrders(prevSelected => {
            if (isChecked) {
                return [...prevSelected, mealOrderId];
            } else {
                return prevSelected.filter(id => id !== mealOrderId);
            }
        });
    };

    // Handle releasing the order
    const handleRelease = async () => {
        setIsLoading(true);
        try {
            const id = localStorage.getItem('id');
            const token = localStorage.getItem('token');
            const releaseMealsIds = {
                mealOrderIds: selectedMealOrders
            }
            const response = releaseMeals(id!, token!, releaseMealsIds);
            console.log(response);
            toast.success('Order released successfully!');
        } catch (error) {
            console.error('Error releasing order:', error);
            toast.error('Error releasing order!');
        } finally {
            setIsLoading(false);
            onCloseCallback();
        }
    };

    const onClose = () => {
        setIsLoading(false);
        // only if there were any meal orders available to release show the toast
        if (selectedMealOrders.length > 0) {
            toast.success('Canceled releasing order!');
        }
        onCloseCallback();
    }

    const bodyContent = (
        <>
            <div>
                <div className="fs-16 ">Student Information:</div>
                <div
                    className="text-indigo fs-28 font-w600 mt-2">{studentOrderedMeals.student.firstName} {studentOrderedMeals.student.lastName}</div>
                <div className="fs-16 text-black ">Personal ID: {studentOrderedMeals.student.personalIdNumber}</div>
            </div>
            <div>
                {/*if there is more than 0 meals in mealOrders then show the header*/}
                {studentOrderedMeals.mealOrders.length === 0 ? (
                    /*centered h3*/
                    <h3 style={{textAlign: 'center'}}>No meals ordered for this student</h3>
                ) : (
                    <div>
                        <h3>Ordered Meals</h3>
                        {studentOrderedMeals.mealOrders.map((order) => (
                            <MealOrderCard
                                key={order.id}
                                mealOrderId={order.id}
                                productName={order.menuPosition.meal.name}
                                imageUrl={order.menuPosition.meal.imagePath}
                                description={order.menuPosition.meal.description}
                                state={order.orderState}
                                onCheckboxChange={handleCheckboxChange}
                                canBeReleased={order.orderState === 'RECEIVED'}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={isOpen}
            title="Release Order"
            actionLabel="Release"
            actionEnabled={selectedMealOrders.length > 0}
            onClose={onClose}
            onSubmit={handleRelease}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    );
};

export default OrderReleaseModal;
