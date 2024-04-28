"use client"
import React, {useEffect, useState} from 'react';
import PageHeader from "@/components/dashboard/PageHeader";
import {getChildren, getOrders} from "@/app/services/parentService";
import ArchiveOrderCard from "@/components/dashboard/ArchiveOrderCard";
import CalendarComp from "@/components/dashboard/Calendar";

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

interface PaymentPosition {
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
    studentId: string,
    student: Student
}

interface Student {
    id: string;
    firstName: string;
    lastName: string;
}

interface MenuPosition {
    id: number,
    maxNumberOfMeals: number,
    meal: Meal,
    menuId: number
}

interface StudentMap {
    [key: string]: string;
}

export default function Calendar() {

    const [orders, setOrders] = useState<Order[] | null>(null);
    // const [students, setStudents] = useState<StudentMap>({});

    const getAllOrders = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token) {
            try {
                const responseOrders = await getOrders(id, token)
                setOrders(responseOrders || null)
                console.log('Menus displayed:', responseOrders);
            } catch (error) {
                console.error("Error fetching menus: ", error);
            }
        } else {
            throw Error("id or token is not valid")
        }
    }

    useEffect(() => {
        getAllOrders();
    }, []);

    const getCalendarEventsFromOrders = (orders: Order[]): any[] => {
        return orders
            // .filter(order => order.orderState !== 'NEW') // Exclude new orders
            .map(order => {
                return {
                    title: `${order.student.firstName} ${order.student.lastName}: ${order.menuPosition.meal.name}`,
                    date: order.date,
                    status: order.orderState
                };
            });
    };


    const calendarEvents = orders ? getCalendarEventsFromOrders(orders) : [];

    return (
        <div>
           <CalendarComp events={calendarEvents} />
        </div>
    )
}
