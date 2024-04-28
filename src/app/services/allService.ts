import axios from 'axios';

const API_BASE_URL =`${process.env.NEXT_PUBLIC_API_URL}/api/v1/`;

export const getAllergens = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}allergen`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getIngredients = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}admin/ingredient`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getSchool = async (token: string) => {
    const response = await axios.get(`${API_BASE_URL}school`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};