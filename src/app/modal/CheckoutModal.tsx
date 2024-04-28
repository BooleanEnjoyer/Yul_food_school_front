'use client';
import Modal from "./Modal";

import {useEffect, useState} from "react";
import useCheckoutModal from "../hooks/useCheckoutModal";
import {checkout} from "@/app/services/parentService";
import OrderCard from "@/components/dashboard/OrderCard";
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

interface PaymentPosition {
    id: number,
    price: number,
    paymentId: number,
    mealOrderId: number,
}

interface Order {
    id: number,
    date: string,
    paymentPosition?: PaymentPosition,
    orderState: string,
    menuPosition: MenuPosition,
    studentId: string
}

interface Product {
    id: number;
    productName: string;
    price: number;
    imageUrl: string;
    weight: number;
    description: string;
    allergens: Allergen[];
    calories: number;
    carbs: number;
    protein: number;
    fats: number;
    fiber: number;
    studentName: string;
    studentId: number
    date: string;
}

const CheckoutModal = () => {
    const useCheckout = useCheckoutModal();
    const [isLoading, setIsLoading] = useState(false);
    const [orders, setOrders] = useState<Product[]>([]);

    useEffect(() => {
        const storedOrders = localStorage.getItem('recentOrders');
        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        } else
        {
            setOrders([])
        }
        console.log(orders);
    }, [useCheckout.isOpen]);

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const email = localStorage.getItem('email');
            const token = localStorage.getItem('token');
            const productOrderIds: number[] = orders?.map(order => order.id) || [];

            if (email && token) {
                const response = await checkout(token, email, productOrderIds);
                console.log('Checkout response:', response);

                if (response) {
                    localStorage.removeItem('recentOrders');
                    // toast.success('Checkout success');
                    window.location.href = response.data;
                } else {
                    toast.error('Checkout failed. Please try again.');
                }
            } else {
                throw new Error("Email or token is not valid");
            }
        } catch (error) {
            console.error('Error during checkout:', error);
        } finally {
            setIsLoading(false);
            useCheckout.onClose();
        }
    };


    const calculateTotal = () => {
        return orders.reduce((total, order) => total + order.price, 0);
    };


    const bodyContent = (
        <div className="basic-form">
            <form>
                <div className="row">
                    <div className="row">
                        {orders?.map(order => (
                            <div key={order.id} className="col-12">
                                <OrderCard
                                    id={order.id}
                                    productName={order.productName}
                                    price={order.price}
                                    imageUrl={order.imageUrl}
                                    allergens={order.allergens}
                                    orderState={"NEW"}
                                    date={order.date}
                                    childId={order.studentId.toString()}
                                    childName={order.studentName}
                                    mode={'checkout'}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="row">
                    <div className="mt-2 d-flex justify-content-end w-100 fw-bold text-black text">
                        Total: {calculateTotal().toFixed(2)}$
                    </div>
                </div>
            </form>
        </div>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={useCheckout.isOpen}
            title="Payment form"
            actionLabel="Pay"
            onClose={useCheckout.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="lg"
        />
    )
}

export default CheckoutModal;
