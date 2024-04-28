"use client"
import { useEffect, useState } from 'react';
import PageHeader from "@/components/dashboard/PageHeader";
import OfferDetails from "@/components/dashboard/OfferDetails";
import { getMenuPosition } from '@/app/services/parentService';

type Allergen = {
  id: number;
  name: string;
}

type Ingredient = {
  id: number;
  name: string;
  description: string,
}


type Meal = {
  id: number,
  name: string,
  description: string,
  imagePath: string,
  price: number,
  weight: number;
  calories: number;
  carbs: number;
  protein: number;
  fats: number;
  fiber: number;
  allergens: Allergen[];
  ingredients: Ingredient[];
  active: boolean;
  canBeEditedOrDeleted: boolean;
}
interface MenuPosition{
  id: number,
  maxNumberOfMeals: number,
  meal: Meal,
  menuId: number,
  canBeEditedOrDeleted: boolean;
}
export default function Profile() {
  const [menuPositionData, setMenuPositionData] = useState<MenuPosition | null>(null);
  function parseIdFromURL() {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const parts = pathname.split('/');
      const menuPositionId = parts[parts.length - 1];
      return menuPositionId;
    }
  }

  const getOfferDetails = async () => {
    const id = localStorage.getItem('id');
    const token = localStorage.getItem('token');
    const menuPositionId = parseIdFromURL();
    localStorage.setItem("menuPositionId",menuPositionId || '');
    if (id && token && menuPositionId) {
      try {
        const data = await getMenuPosition(id, token, menuPositionId);
        setMenuPositionData(data)
      } catch (error) {
        console.error(error);
      }
    } else {
      console.error("id or token is not valid");
    }

    console.log("menuPositionData", menuPositionData);
  };
  useEffect(() => {
    getOfferDetails();
  }, []);
  return (
    <div>
      <PageHeader
        name="Offer details"
        description="Here you can see details about offer"
        textColor="black" />
      <OfferDetails
        id={menuPositionData?.id ?? 0}
        imagePath={menuPositionData?.meal.imagePath ?? ''}
        name={menuPositionData?.meal.name ?? ''}
        price={menuPositionData?.meal.price ?? 0}
        weight={menuPositionData?.meal.weight ?? 0}
        description={menuPositionData?.meal.description ?? ''}
        allergens={menuPositionData?.meal.allergens ?? []}
        ingredients={menuPositionData?.meal.ingredients ?? []}
        calories={menuPositionData?.meal.calories ?? 0}
        carbs={menuPositionData?.meal.carbs ?? 0}
        protein={menuPositionData?.meal.protein ?? 0}
        fats={menuPositionData?.meal.fats ?? 0}
        fiber={menuPositionData?.meal.fiber ?? 0}
        addToCart={true}
      />
    </div>
  )
}
