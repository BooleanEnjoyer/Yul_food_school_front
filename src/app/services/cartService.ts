// services/schoolService.ts
import axios from 'axios';
import { getChild } from "@/app/services/parentService";
interface CartData {
	orders: Order[];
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
	paymentPosition?: PaymentPosition,
	orderState: string,
	menuPosition: MenuPosition,
	studentId: string
  }

let orders: Order[] = [];


export const pushToCart = async ( order : Order) => {
	console.log("cartService", order);
	orders.push(order);
};

export const getCart = async  ()=>{
	return orders;
};

export const cleanCart = () => {
	orders = [];
}
