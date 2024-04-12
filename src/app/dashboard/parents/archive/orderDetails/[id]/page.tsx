"use client"
import { useEffect, useState } from 'react';
import PageHeader from "@/components/dashboard/PageHeader";
import OfferDetails from "@/components/dashboard/OfferDetails";
import { getMenuPosition, getOrders } from '@/app/services/parentService';
import OrderCard from '@/components/dashboard/OrderCard';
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
export default function Profile() {
  function parseIdFromURL() {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const parts = pathname.split('/');
      const orderId = parts[parts.length - 1];
      return orderId;
    }
    return '';
  }
  const [orders, setOrders] = useState<Order[] | null>(null);
  const orderId=parseInt(parseIdFromURL(), 10) || -1;
  const getOrderDetails = async () => {
      const id = localStorage.getItem('id');
      const token = localStorage.getItem('token');
      const studentId = localStorage.getItem('studentId');
      
      if (id && token && studentId) {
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
  };
  const order = orders?.find(order => order.id === orderId);
  useEffect(() => {
    getOrderDetails();
    
  }, []);
  return (
    <div>
      <PageHeader
        name="Order details"
        description="Here you can see details about your order"
        textColor="black" />
        {orders && order ?

            <OfferDetails
                id={order.id ?? 0}
                imagePath={order.menuPosition.meal.imagePath ?? ''}
                name={order.menuPosition.meal.name ?? ''}
                price={order.menuPosition.meal.price ?? 0}
                weight={order.menuPosition.meal.weight ?? 0}
                description={order.menuPosition.meal.description ?? ''}
                allergens={order.menuPosition.meal.allergens ?? []}
                ingredients={order.menuPosition.meal.ingredients ?? []}
                calories={order.menuPosition.meal.calories ?? 0}
                carbs={order.menuPosition.meal.carbs ?? 0}
                protein={order.menuPosition.meal.proteins ?? 0}
                fats={order.menuPosition.meal.fats ?? 0}
                fiber={order.menuPosition.meal.fiber ?? 0}
                addToCart={false}
            />
       :<p>Order not found</p> }
    </div>
  )
}
