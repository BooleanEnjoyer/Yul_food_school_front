"use client"
import React, {useEffect, useState} from 'react';
import PageHeader from "@/components/dashboard/PageHeader";
import {getChildren, getOrders} from "@/app/services/parentService";
import ArchiveOrderCard from "@/components/dashboard/ArchiveOrderCard";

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
    studentId: string
    student: {id: string, firstName: string, lastName: string}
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

export default function Archive() {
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

    // const getAllStudents = async () => {
    //     const id = localStorage.getItem('id');
    //     const token = localStorage.getItem('token');
    //     if (id && token) {
    //         try {
    //             const responseStudents = await getChildren(id, token);
    //             const studentMap = responseStudents.reduce((map: StudentMap, student: Student) => {
    //                 console.log(student)
    //                 map[student.id] = `${student.firstName} ${student.lastName}`;
    //                 return map;
    //             }, {} as StudentMap);
    //             setStudents(studentMap);
    //             console.log("heloo")
    //             console.log(studentMap)
    //             console.log(students)
    //             console.log(responseStudents);
    //         } catch (error) {
    //             console.error("Error fetching menus: ", error);
    //         }
    //     } else {
    //         throw Error("id or token is not valid")
    //     }
    // }


    useEffect(() => {
        getAllOrders();
    }, []);

    return (
        <div>
            <PageHeader
                name="Archive of your orders"
                description="Here you can see details about your offers"
                textColor="black"/>
            <div className="row">
                <div>
                    {(orders?.length === 0 || !orders) ? <p>No orders found.</p>
                        :
                        <div className="row">
                            <div className="row">
                                {orders?.map((data, index) => (
                                    <div key={index} className="col-xl-6 col-12">
                                        <ArchiveOrderCard
                                            id={data.id}
                                            productName={data.menuPosition.meal.name}
                                            price={data.menuPosition.meal.price}
                                            imageUrl={data.menuPosition.meal.imagePath}
                                            allergens={data.menuPosition.meal.allergens}
                                            index={data.menuPosition.id}
                                            orderState={data.orderState}
                                            date={data.date}
                                            studentId={data.student.id}
                                            studentName={`${data.student.firstName} ${data.student.lastName}`?? 'Unknown'}
                                            refreshListAfterAction={getAllOrders}
                                            mealOrderId={data.menuPosition.id}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}
