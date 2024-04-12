'use client';
import Modal from "./Modal";

import {useEffect, useState} from "react";
import useCheckoutModal from "../hooks/useCheckoutModal";
import {checkout} from "@/app/services/parentService";
import {getCart} from "../services/cartService";
import OrderCard from "@/components/dashboard/OrderCard";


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

interface CheckoutProps {

}

const CheckoutModal1: React.FC<CheckoutProps> = () => {
    const useCheckoutModalWindow = useCheckoutModal();
    const [isLoading, setIsLoading] = useState(false);
    const [total, setTotal] = useState<number>(0);
    const [orders, setOrders] = useState<Order[]>([]);
    let ordersData:Order[]=[];
    const getAll = async () => {
        ordersData = await getCart()
        setOrders(ordersData);
        countTotal();
    };
    const countTotal = () => {
        console.log(ordersData);
        const totalValue = ordersData?.reduce((sum, order) => {
            return sum + (order.menuPosition?.meal.price || 0);
        }, 0);
        console.log(totalValue)
        setTotal(totalValue || 0)
    };

    useEffect(() => {
        getAll();
    }, [useCheckoutModalWindow.isOpen]);


    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const email = localStorage.getItem('email');
            const token = localStorage.getItem('token');
            const mealOrderIds: number[] = orders?.map(order => order.id) || [];
            if (email && token) {
                const responsePage = await checkout(token, email, mealOrderIds);
                console.log('Response page:', responsePage);
                // Reload the page
                window.location.reload();
            } else {
                throw Error("id or token is not valid")
            }
            // handle closing of modal and other operations post submission
        } catch (error) {
            console.error('Error receiving response:', error);
            // Handle error
        }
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
                                    productName={order.menuPosition.meal.name}
                                    price={order.menuPosition.meal.price}
                                    imageUrl={order.menuPosition.meal.imagePath}
                                    allergens={order.menuPosition.meal.allergens}
                                    index={order.menuPosition.id}
                                    orderState={order.orderState}
                                    date={order.date}
                                    childId={order.studentId}
                                    mode={'checkout'}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="row">
                    <div className="mt-2 d-flex justify-content-end w-100 fw-bold text-black text">
                        Total: {total.toFixed(2)}$
                    </div>
                </div>
            </form>
        </div>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={useCheckoutModalWindow.isOpen}
            title="Payment form"
            actionLabel="Pay"
            onClose={useCheckoutModalWindow.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="lg"
        />
    )
}

export default CheckoutModal1;
