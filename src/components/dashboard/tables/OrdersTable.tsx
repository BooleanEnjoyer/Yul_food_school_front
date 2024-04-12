"use client";

import React, { useEffect } from "react";
import $ from 'jquery';
import 'datatables.net';
import OrderCard from "../OrderCard";
import PageHeader from "../PageHeader";

interface TableProps {
    data: Order[] | null;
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

interface PaymentPosition{
    id: number,
    price: number,
    paymentId: number,
    mealOrderId: number,
  }

interface Order {
    id: number,
    date: string,
    paymentPosition: PaymentPosition,
    orderState: string,
    menuPosition: MenuPosition,
    studentId: string
}

interface MenuPosition {
    id: number,
    maxNumberOfMeals: number,
    meal: Meal,
    menuId: number
}

const OrdersTable: React.FC<TableProps> = ({ data }) => {
    return (
        <div>
            {(data?.length === 0 || !data) ? <p>No orders found.</p>
                :
                <div className="row">
                    <div className="row">
                        {data?.map((data, index) => (
                            <div key={index} className="col-xl-6 col-12">
                                <OrderCard
                                    id={data.id}
                                    productName={data.menuPosition.meal.name}
                                    price={data.menuPosition.meal.price}
                                    imageUrl={data.menuPosition.meal.imagePath}
                                    allergens={data.menuPosition.meal.allergens}
                                    index={data.menuPosition.id}
                                    orderState={data.orderState}
                                    archive={true}
                                    date={data.date}
                                    childId={data.studentId}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            }
        </div>
    )
}

export default OrdersTable;
