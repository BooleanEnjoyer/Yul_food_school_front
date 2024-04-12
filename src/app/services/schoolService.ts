// services/schoolService.ts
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
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/school/`;

export const getSchoolProfile = async (id: string, token: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getAllStudents = async (id: string, token: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}/student`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getStudent = async (id: string, token: string, studentId: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}/student/${studentId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


export const addStudent = async (id: string, token: string, studentData: StudentCreateData) => {
    console.log(studentData)
    const response = await axios.post(`${API_BASE_URL}${id}/student`, studentData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });
    return response.data;
};

export const updateStudent = async (id: string, token: string , studentId: string, profileData: {
    personalIdNumber?: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
}) => {
    const response = await axios.patch(`${API_BASE_URL}${id}/student/${studentId}`, profileData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateParent = async (id: string, token: string , parentId: string, profileData: {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
}) => {
    const response = await axios.patch(`${API_BASE_URL}${id}/parent/${parentId}`, profileData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const deleteStudent = async (id: string, token: string, studentId: string) => {
    const response = await axios.delete(`${API_BASE_URL}${id}/student/${studentId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

// In your schoolService.ts file
export const importStudentsCSV = async (schoolId: string, token: string, file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(
        `${API_BASE_URL}${schoolId}/student/import`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data',
            },
        }
    );
    return response.data;
};


export const getMealOrderBySchoolId = async (schoolId: string, token: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${schoolId}/meal-order`,  {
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

export const getMealOrderBySchoolIdChild = async (schoolId: string, token: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}${schoolId}/meal-order-child`,  {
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


export const receivedMealOrders = async (schoolId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${schoolId}/meal-order/state/received`, {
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

export const rejectMealOrders = async (schoolId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${schoolId}/meal-order/state/rejected`, {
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

export const releasedMealOrders = async (schoolId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${schoolId}/meal-order/state/released`, {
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

export const getStudentByQRCode = async (id: string, token: string, secret: string) => {
    const response = await fetch(`${API_BASE_URL}${id}/student/orders-by-card/${secret}`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return await response.json();
};

export const releaseMeals = async (id: string, token: string, mealOrderIds: {
    mealOrderIds: number[];
}) => {
    console.log("body", mealOrderIds)
    const response = await axios.post(`${API_BASE_URL}${id}/meal-order/state/released`, mealOrderIds, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        }
    });
};