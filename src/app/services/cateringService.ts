// services/cateringService.ts
import axios from 'axios';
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

interface MealData {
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
}


const API_BASE_URL =`${process.env.NEXT_PUBLIC_API_URL}/api/v1/catering/`;

export const getCateringProfile = async (id: string, token: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateCateringProfile = async (id: string, token: string, profileData: {
    address?: string;
    phoneNumber?: string;
}) => {
    const response = await axios.patch(`${API_BASE_URL}${id}`, profileData, {
        headers: {

            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateCateringProfileImage = async (id: string, token: string, profileData: {
    file: File
}) => {
    const formData = new FormData();
    formData.append('image', profileData.file);

    const response = await axios.patch(`${API_BASE_URL}${id}/image`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
        }
    });
    return response.data;
};

export const getMealsByCateringId = async (cateringId: string, token: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${cateringId}/meal`,  {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data',
            }
        });
        return response.data;
    } catch (error) {
        // Handle the error accordingly
        console.error("Error fetching meals: ", error);
        throw error;
    }
};

export const addMeal = async (id: string, token: string, mealData: any, imageFile: any) => {
    const formData = new FormData();
    formData.append('image', imageFile);

    // Append each mealData property to formData
    Object.keys(mealData).forEach(key => {
        formData.append(key, mealData[key]);
    });

    const response = await axios.post(`${API_BASE_URL}${id}/meal`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};

export const updateMeal = async (id: string, mealId: string, token: string, mealData: any, imageFile: any) => {
    const formData = new FormData();
    formData.append('image', imageFile);

    // Append each mealData property to formData
    Object.keys(mealData).forEach(key => {
        formData.append(key, mealData[key]);
    });

    const response = await axios.patch(`${API_BASE_URL}${id}/meal/${mealId}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};

export const getMeal = async (id: string, token: string, mealId: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}/meal/${mealId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const deleteMeal = async (id: string, token: string, mealId: string) => {
    const response = await axios.delete(`${API_BASE_URL}${id}/meal/${mealId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


export const getMenuByCateringId = async (cateringId: string, token: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${cateringId}/menu`,  {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        console.log(response.data)
        return response.data;
    } catch (error) {
        // Handle the error accordingly
        console.error("Error fetching menu: ", error);
        throw error;
    }
};

export const getMenuByMenuId = async (cateringId: string, token: string, menuId: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${cateringId}/menu/${menuId}`,  {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        console.log(response.data)
        return response.data;
    } catch (error) {
        // Handle the error accordingly
        console.error("Error fetching menu: ", error);
        throw error;
    }
};

export const addMenu = async (id: string, token: string, menuData: any) => {

    const response = await axios.post(`${API_BASE_URL}${id}/menu`, menuData, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};

export const addMenuPosition = async (id: string, token: string, menuPositionId:string, menuPositionData: any) => {

    const response = await axios.post(`${API_BASE_URL}${id}/menu/${menuPositionId}/menu-position`, menuPositionData, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};

export const updateMenu = async (id: string, token: string, menuId: string, menuData: any) => {

    const response = await axios.patch(`${API_BASE_URL}${id}/menu/${menuId}`, menuData, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};

export const updateMenuPosition = async (id: string, token: string, menuId: string, menuPositionId: string, menuPositionData: any) => {

    const response = await axios.patch(`${API_BASE_URL}${id}/menu/${menuId}/menu-position/${menuPositionId}`, menuPositionData, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};


export const deleteMenuPosition = async (id: string, token: string ,menuId: string, menuPositionId:string) => {

    const response = await axios.delete(`${API_BASE_URL}${id}/menu/${menuId}/menu-position/${menuPositionId}`,{
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    return response.data;
};

export const deleteMenu = async (id: string, token: string, menuId: string) => {
    const response = await axios.delete(`${API_BASE_URL}${id}/menu/${menuId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getMealOrderByCateringId = async (cateringId: string, token: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${cateringId}/meal-order`,  {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        console.log(response.data)
        return response.data;
    } catch (error) {
        // Handle the error accordingly
        console.error("Error fetching menu: ", error);
        throw error;
    }
};

export const getMealOrderByCateringIdChild = async (cateringId: string, token: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${cateringId}/meal-order-child`,  {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        console.log(response.data)
        return response.data;
    } catch (error) {
        // Handle the error accordingly
        console.error("Error fetching menu: ", error);
        throw error;
    }
};

export const acceptMealOrders = async (cateringId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${cateringId}/meal-order/state/accepted`, {
            mealOrderIds,
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log('Orders accepted:', response.data);
        return response.data;
    } catch (error) {
        console.error("Error accepting orders: ", error);
        throw error;
    }
};

export const inPreparationMealOrders = async (cateringId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${cateringId}/meal-order/state/in-preparation`, {
            mealOrderIds,
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log('Orders accepted:', response.data);
        return response.data;
    } catch (error) {
        console.error("Error accepting orders: ", error);
        throw error;
    }
};

export const readyForDeliveryMealOrders = async (cateringId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${cateringId}/meal-order/state/ready-for-delivery`, {
            mealOrderIds,
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log('Orders accepted:', response.data);
        return response.data;
    } catch (error) {
        console.error("Error accepting orders: ", error);
        throw error;
    }
};

export const readyInDeliveryMealOrders = async (cateringId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${cateringId}/meal-order/state/in-delivery`, {
            mealOrderIds,
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log('Orders accepted:', response.data);
        return response.data;
    } catch (error) {
        console.error("Error accepting orders: ", error);
        throw error;
    }
};

