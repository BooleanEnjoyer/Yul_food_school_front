// services/schoolService.ts
import axios from 'axios';

interface ParentData {
    parentId: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
}

interface ChildData {
    firstName: string;
    lastName: string;
}

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/parent/`
export const getParentProfile = async (id: string, token: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log("Response ", response.data);
    return response.data;
};


export const getChild = async (id: string, token: string, studentId: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}/student/${studentId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


export const getChildren = async (id: string, token: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}/student`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const updateChild = async (id: string, token: string, studentId: string, profileData: {
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
}) => {
    console.log(id);
    console.log(token);
    console.log(studentId);
    console.log(profileData);
    const response = await axios.patch(`${API_BASE_URL}${id}/student/${studentId}`, profileData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log(response.data);
    return response.data;
};

export const updateParent = async (id: string, token: string, profileData: {
    phoneNumber?: string,
    firstName?: string;
    lastName?: string;
    email?: string;
}) => {
    console.log(id);
    console.log(token);
    console.log(profileData);
    const response = await axios.patch(`${API_BASE_URL}${id}`, profileData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log("Response", response.data);
    return response.data;
};


export const getNewStudentCard = async (id: string, token: string, studentId: string) => {
    const response = await axios.post(`${API_BASE_URL}${id}/student/${studentId}/student-card`,
        {}, // Empty payload, adjust as needed
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    console.log("Response", response.data);
    return response.data;
}

export const getMenuPositions = async (id: string, token: string, studentId: string, date: string) => {

    console.log(id);
    console.log(token);
    console.log(studentId);
    console.log(date);
    const response = await axios.get(`${API_BASE_URL}${id}/student/${studentId}/menu-position`,
        // Empty payload, adjust as needed
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                date: date
            }
        }
    );
    console.log("Response", response.data);
    return response.data;
}

export const getRecommendations = async (id: string, token: string, studentId: string, date: string) => {

    const response = await axios.get(`${API_BASE_URL}${id}/student/${studentId}/suggested-menu-position`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                date: date
            }
        }
    );
    console.log("getRecomndations", response.data);
    return response.data;
}


export const getMenuPosition = async (id: string, token: string, menuPositionId: string) => {
    console.log(id);
    console.log(token);
    console.log(menuPositionId);
    const response = await axios.get(`${API_BASE_URL}${id}/menu-position/${menuPositionId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
        }
    );
    console.log("Response", response.data);
    return response.data;
}
export const getOrders = async (id: string, token: string) => {

    console.log(id);
    console.log(token);
    const response = await axios.get(`${API_BASE_URL}${id}/meal-order`,
        // Empty payload, adjust as needed
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
        }
    );
    console.log("Response", response.data);
    return response.data;
}

export const addOrder = async (id: string, token: string, studentId: string, menuPositionId: string, date: string) => {

    const response = await axios.post(`${API_BASE_URL}${id}/student/${studentId}/meal-order`, {
        newMealOrders: [{
            menuPositionId: menuPositionId,
            date: date
        }],
    }, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });
    console.log("Response", response.data);
    return response.data;
}


export const getChildNameAndSurname = async (id: string, token: string, studentId: string) => {
    const response = await axios.get(`${API_BASE_URL}${id}/student/${studentId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const child: ChildData = response.data;
    return `${child.firstName} ${child.lastName}`
};

export const getUnpaidOrders = async (id: string, token: string) => {
    console.log(id);
    console.log(token);
    const response = await axios.get(`${API_BASE_URL}${id}/meal-order/state/unpaid`,
        // Empty payload, adjust as needed
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
        }
    );
    console.log("Response", response.data);
    return response.data;
}

export const checkout = async (token: string, email: string, mealOrderIds: number[]) => {
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/payment/stripe-payment/checkout/hosted`,
        {
            mealOrderIds: mealOrderIds,
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
    console.log("Response", response);
    return response;
}

export const cancelMealOrders = async (parentId: string, mealOrderIds: number[], token: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}${parentId}/meal-order/state/cancelled`, {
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


export const getCalendar = async (id: string, token: string) => {

    console.log(id);
    console.log(token);
    const response = await axios.get(`${API_BASE_URL}${id}/meal-order/calendar`,
        // Empty payload, adjust as needed
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
        }
    );
    console.log("Response", response.data);
    return response.data;
}

