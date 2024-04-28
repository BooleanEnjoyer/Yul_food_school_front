'use client';
import Modal from "./Modal";


import React, {useEffect, useRef, useState} from "react";

import Select, {ActionMeta, MultiValue} from 'react-select';
import useMealModal from "@/app/hooks/useMealModal";
import {addMeal, addMenu, addMenuPosition, getMealsByCateringId} from "@/app/services/cateringService";
import {getAllergens, getIngredients, getSchool} from "@/app/services/allService";
import {
    validateAllergens,
    validateCalories, validateCarbohydrates,
    validateDescription, validateFats, validateFiber, validateImageFile, validateIngredients,
    validatePrice, validateProtein,
    validateTitle,
    validateWeight
} from "@/app/validation/mealModalValidators";
import useMenuModal from "@/app/hooks/useMenuModal";
import useOrderModal from "@/app/hooks/useOrderModal";

type OptionType = { value: string; label: string; };

type Allergen = {
    id: number;
    name: string;
};

type Ingredient = {
    id: number;
    name: string;
    description: string;
};

type Meal = {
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
};

type Student = {
    id: number;
    personalIdNumber: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    parentId: number;
    allergens: Allergen[];
    enabled: boolean;
    schoolName: string;
    studentCard: {
        id: number;
        creationDate: string;
        expirationDate: string;
        secret: string;
        active: boolean;
    };
};

type MealOrderStudents = {
    mealOrderId: number;
    student: Student;
};
type MealOrder = {
    meal: Meal;
    mealOrderStudents: MealOrderStudents[];
    quantity: number;
};

type Order = {
    date: string;
    mealOrders: MealOrder[];
    schoolId: number;
    schoolName: string;
    schoolAddress: string;
    orderState: string;
    name: string;
    menuPositions: string[];
};

const OrderModal = () => {
    const useOrderModelStore = useOrderModal();

    const [isLoading, setIsLoading] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<any>(null);
    const [order, setOrder] = useState<Order | null>(null);
    const [selectedMealOrder, setSelectedMealOrder] = useState<MealOrder | null>(null); // New state for selected meal order

    useEffect(() => {
        if (useOrderModelStore.isOpen) {
            const rowData = localStorage.getItem('selectedRowData');
            console.log(rowData)
            if (rowData) {
                setOrder(JSON.parse(rowData));
            }
        }
    }, [useOrderModelStore.isOpen]);

    const handleMealOrderClick = (mealOrder: MealOrder) => {
        // Toggle the display of meal order details
        if (selectedMealOrder === mealOrder) {
            setSelectedMealOrder(null); // Hide details if the same meal order is clicked again
        } else {
            setSelectedMealOrder(mealOrder); // Show details for the clicked meal order
        }
    };

    function getBtnClass(orderState: string) {
        switch (orderState) {
            case 'PAID':
            case 'ACCEPTED':
            case 'RECEIVED':
                return 'badge-success';
            case 'NEW':
            case 'CANCELED':
                return 'badge-warning';
            case 'IN_PREPARATION':
            case 'READY_FOR_DELIVERY':
                return 'badge-primary';
            case 'IN_DELIVERY':
            case 'REJECTED':
                return 'badge-danger';
            default:
                return 'badge-secondary';
        }
    }
    function getStatusTitle(orderState: string) {
        switch (orderState) {
            case 'PAID':
                return 'Order is paid';
            case 'ACCEPTED':
                return 'Order has been accepted';
            case 'RECEIVED':
                return 'Order has been received';
            case 'NEW':
                return 'New order placed';
            case 'CANCELED':
                return 'Order has been canceled';
            case 'IN_PREPARATION':
                return 'Order is being prepared';
            case 'READY_FOR_DELIVERY':
                return 'Order is ready for delivery';
            case 'IN_DELIVERY':
                return 'Order is in delivery';
            case 'REJECTED':
                return 'Order has been rejected';
            default:
                return 'Unknown order status';
        }
    }


    const bodyContent = (
        <div className="container">
            {order &&
                <>
                    <div className="row">
                        <div className="row">
                            <div className="col-6">
                                <div className="row">
                                    <div className="text-indigo fs-28 font-w600">{order.schoolName}</div>
                                    <div className="fs-16 mt-2">{order.schoolAddress}</div>

                                </div>
                            </div>
                            <div className="col-6 text-end">
                                <div className="mb-3">{order.date}</div>
                                <div className={`badge badge-xl ${getBtnClass(order.orderState)}`}>
                                    {getStatusTitle(order.orderState)}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 mt-4">
                        <div className="fs-20 mb-3 text-black font-w500">Order Position:</div>
                        <ul className="list-group">
                            {order.mealOrders.map((mealOrder, index) => (
                                <li key={index} className="list-group-item"
                                    onClick={() => handleMealOrderClick(mealOrder)}>
                                    <div className="row">
                                        <div className="col-3">
                                            <img
                                                src={mealOrder.meal.imagePath ? mealOrder.meal.imagePath : "https://s3.foodhub.duckdns.org/foodhub/clip-add-image.png"}
                                                alt={mealOrder.meal.name}
                                                className="product-image"/>
                                        </div>
                                        <div className="col-9">
                                            <div className="fs-18 text-black">
                                                <strong>{mealOrder.meal.name}</strong> - {mealOrder.meal.price} $/pos.
                                            </div>
                                            <div></div>
                                            <div className="fs-16 mt-2">Quantity: {mealOrder.quantity}</div>
                                            <div className="toggle-details mt-2 text-blue">
                                                {selectedMealOrder === mealOrder ? "Hide Procurement Details" : "Show Procurement Details"}
                                            </div>

                                            <ul className="list-group">
                                                {selectedMealOrder && selectedMealOrder === mealOrder && (
                                                    <div className="ms-4">
                                                        {mealOrder.mealOrderStudents.map((student, idx) => (
                                                            <li key={idx} className="list-group-item text-black">
                                                                <div key={idx}>
                                                                    <div className="row">
                                                                        <div className="col-4 ">
                                                                            <div className="fs-14 ms-3 text-grey">Meal
                                                                                order id:
                                                                            </div>
                                                                            <div className="fs-16 me-3 ">
                                                                                {student.mealOrderId}
                                                                            </div>

                                                                        </div>
                                                                        <div className="col-8">
                                                                            <div className="alternative-link-text mb-1">
                                                                                <i className="fi fi-sr-user me-2"></i>
                                                                                {student.student.firstName} {student.student.lastName}
                                                                            </div>
                                                                            <div className="fs-14 ms-3 text-grey">
                                                                                {student.student.personalIdNumber}
                                                                            </div>
                                                                        </div>

                                                                    </div>
                                                                </div>
                                                            </li>
                                                        ))}
                                                    </div>
                                                )}
                                            </ul>

                                        </div>

                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            }


        </div>
    );


    return (
        <Modal
            disabled={isLoading}
            isOpen={useOrderModelStore.isOpen}
            title="See Order"
            actionLabel="Submit"
            onClose={useOrderModelStore.onClose}
            onSubmit={useOrderModelStore.onClose}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
            withoutSubmit={true}
        />
    )
}

export default OrderModal;
