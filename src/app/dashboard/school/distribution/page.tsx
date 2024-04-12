"use client";

import PageHeader from "@/components/dashboard/PageHeader";

import {useEffect, useState} from "react";
import TableHeader from "@/components/dashboard/tables/TableHeader";

import dynamic from "next/dynamic";
import {getMealOrderBySchoolIdChild, releasedMealOrders} from "@/app/services/schoolService";
import useOrderModal from "@/app/hooks/useOrderModal";

const DistributionTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/DistributionTable'),
    {ssr: false}
);

interface Ingredient {
    id: number;
    name: string;
    description: string;
}

interface Allergen {
    id: number;
    name: string;
}

interface Student {
    id: number;
    personalIdNumber: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    parentEmail: string;
    parentFirstName: string;
    parentLastName: string;
    parentPhoneNumber: string;
    allergens: Allergen[];
    schoolName: string;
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
    canBeEditedOrDeleted: boolean;
}

interface MealOrder {
    date: string;
    id: number;
    meal: Meal
    orderState: string;
    student: Student;
}

interface MealOrderResponse {
    id: number;
    mealOrder: MealOrder;
    cateringName: string;
    cateringAddress: string;
    cateringId: string;

}

interface TableDataRow {
    studentName: string;
    parentName?: string;
    email: string;
    phone?: string;
    cateringName: string;
    menuPosition: string;
    orderState: string;
    dateOfDelivery: string;
    mealOrderId: number;
}

export default function DistributionOrder() {

    const useOrderModelStore = useOrderModal();

    const [activeTab, setActiveTab] = useState('ForDistribution');
    const [mealOrders, setMealOrders] = useState<TableDataRow[]>([]);
    const [filteredMealOrders, setFilteredMealOrders] = useState<TableDataRow[]>([]);

    const fetchData = async () => {
        const id = localStorage.getItem("id");
        const token = localStorage.getItem("token");
        if (id && token) {
            try {

                const data: MealOrderResponse[] = await getMealOrderBySchoolIdChild(id, token);
                console.log(data)
                const processedData: TableDataRow[] = data.map(item => ({
                    studentName: `${item.mealOrder.student.firstName} ${item.mealOrder.student.lastName}`,
                    parentName: `${item.mealOrder.student.parentFirstName} ${item.mealOrder.student.parentLastName}`,
                    email: item.mealOrder.student.parentEmail,
                    phone: item.mealOrder.student.parentPhoneNumber,
                    cateringName: item.cateringName,
                    menuPosition: item.mealOrder.meal.name,
                    mealOrderId: item.mealOrder.id,
                    orderState: item.mealOrder.orderState,
                    dateOfDelivery: item.mealOrder.date
                }));
                console.log(processedData)
                setMealOrders(processedData);
                setFilteredMealOrders(processedData);
            } catch (error) {
                console.error("Error fetching menus: ", error);
                // Implement additional error handling as needed
            }
        }
    };

    useEffect(() => {
        fetchData();
    }, []);


    const forDistributionOrders = filteredMealOrders.filter(order => order.orderState === 'RECEIVED');
    const receivedOrders = filteredMealOrders.filter(order => order.orderState === 'RELEASED');

    const handleSeeAction = (rowData: TableDataRow) => {
        localStorage.setItem('selectedRowData', JSON.stringify(rowData));
        useOrderModelStore.onOpen()
    };

    const handleReleasedOrders = async (orderIds: number[]) => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token && orderIds.length > 0) {
            try {
                console.log(orderIds)
                const result = await releasedMealOrders(id, orderIds, token);
                console.log(orderIds);
                fetchData();
            } catch (error) {
                console.log(error)
            }
        } else {
            console.error('Authentication token is missing or no order IDs to accept');
        }
    };

    const handleDateChange = (selectedDate: Date | null) => {
        if (selectedDate) {
            // Filter mealOrders based on the selected date
            const filteredOrders = mealOrders.filter(order =>
                new Date(order.dateOfDelivery).toDateString() === selectedDate.toDateString()
            );
            setFilteredMealOrders(filteredOrders);
        } else {
            // If no date is selected, show all orders
            setFilteredMealOrders(mealOrders);
        }
    };
    const handleSearch = (searchTerm: string) => {
        if (searchTerm) {
            const filtered = mealOrders.filter(order =>
                order.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.parentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.cateringName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.menuPosition.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredMealOrders(filtered);
        } else {
            setFilteredMealOrders(mealOrders); // Reset if search term is empty
        }
    };

    const handleClearFilters = () => {
        setFilteredMealOrders(mealOrders); // Reset filtered orders to show all
    };
    return (
        <div>

            <div className="container-fluid">
                <PageHeader name="Distribution Order"
                            description="Here you can manage meal distribution for your students. "
                            textColor="primary"/>
                <div className="card">
                    <TableHeader
                        onDateChange={handleDateChange}
                        onClearFilters={handleClearFilters}
                        onSearch={handleSearch}/>
                    <div className="ms-3 me-3 mt-4">
                        {/* Tab Navigation */}
                        <div className="custom-tab-1">
                            <ul className="nav nav-tabs">
                                {/* ForDistribution Tab */}
                                <li className="nav-item">
                                    <a
                                        className={`nav-link ${activeTab === 'ForDistribution' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('ForDistribution')}
                                    >
                                        For distribution
                                    </a>
                                </li>
                                {/* Received Tab */}
                                <li className="nav-item">
                                    <a
                                        className={`nav-link ${activeTab === 'Received' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('Received')}
                                    >
                                        Received
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Tab Content */}
                        <div className="tab-content">
                            {activeTab === 'ForDistribution' && (
                                <div className="tab-pane fade show active" role="tabpanel">
                                    {/* Content for InDelivery Tab */}
                                    <DistributionTableWithNoSSR
                                        data={forDistributionOrders}
                                        isActionButton={true}
                                        actionButtonName={"Released"}
                                        actionButton={handleReleasedOrders}/>
                                </div>
                            )}
                            {activeTab === 'Received' && (
                                <div className="tab-pane fade show active" role="tabpanel">
                                    {/* Content for Returned Tab */}
                                    <DistributionTableWithNoSSR data={receivedOrders}/>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>

    )
}
