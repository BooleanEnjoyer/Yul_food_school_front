// services/cateringService.ts
import axios from 'axios';
interface StudentCreateData {
    personalIdNumber: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    parentFirstName: string;
    parentLastName: string;
    parentEmail: string;
    parentPhoneNumber: string;
}

interface CateringCreateData {
    taxpayerId: string;
    name: string;
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    phoneNumber: string;
    password: string;
}

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/`;

export const getAdminStats = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}stats`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

//Catering
export const getAllCaterings = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}catering`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


export const getCateringProfile = async (id: string, token: string) => {
    const response = await axios.get(`${API_BASE_URL}catering/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};
export const updateCateringProfile = async (cateringId: string, token: string, profileData: {
    taxpayerId: string,
    name: string,
    email: string,
    phoneNumber: string,
    address: string
}) => {
    const response = await axios.patch(`${API_BASE_URL}catering/${cateringId}`, profileData, {
        headers: {

            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateCateringProfileImage = async (cateringId: string, token: string, profileData: {
    file: File
}) => {
    const formData = new FormData();
    formData.append('image', profileData.file);
    console.log(formData);
    const response = await axios.patch(`${API_BASE_URL}catering/${cateringId}/image`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
        }
    });
    return response.data;
};

export const deleteCatering = async (token: string, cateringId: string) => {
    const response = await axios.delete(`${API_BASE_URL}catering/${cateringId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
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
export const addCatering = async (token: string, cateringData: any) => {
    console.log(cateringData)
    const response = await axios.post(`${API_BASE_URL}catering`, cateringData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });
    return response.data;
};



//Parent
export const getParentProfile = async (token: string, parentId: string) => {
    const response = await axios.get(`${API_BASE_URL}parent/${parentId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getAllParents = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}parent`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateParent = async (token: string, parentId: string, profileData: {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
}) => {
    const response = await axios.patch(`${API_BASE_URL}parent/${parentId}`, profileData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


export const deleteParent = async (token: string, parentId: string) => {
    const response = await axios.delete(`${API_BASE_URL}parent/${parentId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

//Schools

export const addSchool = async (token: string, schoolData: any) => {
    console.log(schoolData)
    console.log(token)
    const response = await axios.post(`${API_BASE_URL}school`, schoolData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });
    return response.data;
};


export const getAllSchools = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}school`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log(response.data);
    return response.data;
};
export const deleteSchool = async (token: string, schoolId: string) => {
    const response = await axios.delete(`${API_BASE_URL}school/${schoolId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getSchoolProfile = async (token: string, schoolId: string) => {
    const response = await axios.get(`${API_BASE_URL}school/${schoolId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};
export const updateSchoolProfile = async (schoolId: string, token: string, profileData: {
    taxpayerId: string,
    name: string,
    email: string,
    phoneNumber: string,
    address: string
}) => {
    const response = await axios.patch(`${API_BASE_URL}school/${schoolId}`, profileData, {
        headers: {

            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateSchoolProfileImage = async (schoolId: string, token: string, profileData: {
    file: File
}) => {
    const formData = new FormData();
    formData.append('image', profileData.file);
    const response = await axios.patch(`${API_BASE_URL}school/${schoolId}/image`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
        }
    });
    return response.data;
};

//Ingredients

export const addIngredient = async (token: string, ingredientData: any) => {
    console.log(ingredientData)
    const response = await axios.post(`${API_BASE_URL}ingredient`, ingredientData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });
    return response.data;
};


export const getAllIngredients = async (token: string) => {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/ingredient`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log(response.data);
    return response.data;
};
export const deleteIngredient = async (token: string, ingredientId: string) => {
    const response = await axios.delete(`${API_BASE_URL}ingredient/${ingredientId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getIngredient = async (token: string, ingredientId: string) => {
    const response = await axios.get(`${API_BASE_URL}ingredient/${ingredientId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateIngredient = async (ingredientId: string, token: string, ingredientData: {
    name: string,
    description: string
}) => {
    const response = await axios.patch(`${API_BASE_URL}ingredient/${ingredientId}`, ingredientData, {
        headers: {

            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

//Allergens
export const addAllergen = async (token: string, allergenData: any) => {
    console.log(allergenData)
    const response = await axios.post(`${API_BASE_URL}allergen`, allergenData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });
    return response.data;
};


export const getAllAllergens = async (token: string) => {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/allergen`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log(response.data);
    return response.data;
};
export const deleteAllergen = async (token: string, allergenId: string) => {
    const response = await axios.delete(`${API_BASE_URL}allergen/${allergenId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getAllergen = async (token: string, allergenId: string) => {
    const response = await axios.get(`${API_BASE_URL}allergen/${allergenId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateAllergen = async (allergenId: string, token: string, allergenData: {
    name: string
}) => {
    const response = await axios.patch(`${API_BASE_URL}allergen/${allergenId}`, allergenData, {
        headers: {

            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


export const getConfigurations = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}configuration/recommenders`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateConfiguration = async ( token: string, confData: {
    recommenderType: string,
    numberOfDaysForRisingPopularityRecommender: number
}) => {
    const response = await axios.patch(`${API_BASE_URL}configuration`, confData, {
        headers: {

            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getConfig= async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}configuration`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};