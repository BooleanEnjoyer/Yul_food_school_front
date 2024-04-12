"use client";

import PageHeader from "@/components/dashboard/PageHeader";
import {useEffect, useState} from "react";
import TableHeader from "@/components/dashboard/tables/TableHeader";

import dynamic from "next/dynamic";

import useOrderModal from "@/app/hooks/useOrderModal";
import {getMealOrderBySchoolId, receivedMealOrders, rejectMealOrders} from "@/app/services/schoolService";

const DeliveryTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/DeliveryTable'),
    {ssr: false}
);

interface Student {
    id: number;
    firstName: string;
    lastName: string;
    // inne pola studenta
}

interface Meal {
    id: number;
    name: string;
    // inne pola posiłku
}

interface MealOrder {
    meal: Meal;
    mealOrderStudents: {
        mealOrderId: number,
        student: Student
    }[];
    quantity: number;
}

interface MealOrderResponse {
    date: string;
    mealOrders: MealOrder[];
    cateringId: string;
    cateringName: string;
    orderState: string;
    cateringAddress: string;
}

interface TableDataRow {
    address: string;
    name: string;
    dateOfDelivery: string;
    timeOfDelivery: string;
    menuPositions: string[];
    mealOrders: MealOrder[];
    students?: string[];
    orderState: string;
}

export default function DeliveryOrder() {

    const useOrderModelStore = useOrderModal();

    const [activeTab, setActiveTab] = useState('InDelivery');
    const [mealOrders, setMealOrders] = useState<TableDataRow[]>([]);
    const [filteredMealOrders, setFilteredMealOrders] = useState<TableDataRow[]>([]);

    const fetchData = () => {
        const id = localStorage.getItem("id");
        const token = localStorage.getItem("token");
        if (id && token) {
            getMealOrderBySchoolId(id, token)
                .then((data: MealOrderResponse[]) => {
                    const processedData = data.map(order => ({
                        ...order,
                        dateOfDelivery: order.date,
                        timeOfDelivery: "",
                        address: order.cateringAddress,
                        name: order.cateringName,
                        menuPositions: order.mealOrders.map(mealOrder =>
                            `${mealOrder.quantity} pcs./day ${mealOrder.meal.name}`
                        ),
                        students: order.mealOrders.flatMap(mealOrder =>
                            mealOrder.mealOrderStudents.map(({student}) => `${student.firstName} ${student.lastName}`)
                        ),
                        orderState: order.orderState
                    }));
                    setMealOrders(processedData);
                    setFilteredMealOrders(processedData);
                    console.log(processedData)
                })
                .catch(error => console.error("Error fetching menus: ", error));
        }


    }
    useEffect(() => {
        fetchData()
    }, []);
    const inDeliveryOrders = filteredMealOrders.filter(order => order.orderState === 'IN_DELIVERY');
    const deliveredOrders = filteredMealOrders.filter(order => order.orderState === 'RECEIVED');
    const returnedOrders = filteredMealOrders.filter(order => order.orderState === 'REJECTED');

    const handleSeeAction = (rowData: TableDataRow) => {
        localStorage.setItem('selectedRowData', JSON.stringify(rowData));
        useOrderModelStore.onOpen()
    };

    const handleReceivedOrders = async (orderIds: number[]) => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token && orderIds.length > 0) {
            try {
                console.log(orderIds)
                const result = await receivedMealOrders(id, orderIds, token);
                fetchData();
            } catch (error) {
                // Handle any errors from the acceptance attempt here
            }
        } else {
            console.error('Authentication token is missing or no order IDs to accept');
        }
    };

    const handleRejectOrders = async (orderIds: number[]) => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token && orderIds.length > 0) {
            try {
                console.log(orderIds)
                const result = await rejectMealOrders(id, orderIds, token);
                fetchData();
            } catch (error) {
                // Handle any errors from the acceptance attempt here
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
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            const filtered = mealOrders.filter(order =>
                order.name.toLowerCase().includes(lowerCaseSearchTerm) ||
                order.address.toLowerCase().includes(lowerCaseSearchTerm) ||
                order.menuPositions.some(position => position.toLowerCase().includes(lowerCaseSearchTerm)) ||
                (order.students && order.students.some(student => student.toLowerCase().includes(lowerCaseSearchTerm)))
            );
            setFilteredMealOrders(filtered);
        } else {
            setFilteredMealOrders(mealOrders); // Reset to all orders if search term is cleared
        }
    };

    const handleClearFilters = () => {
        setFilteredMealOrders(mealOrders); // Reset filtered orders to show all
    };
    return (
        <div>
            <div className="container-fluid">
                <PageHeader name="Delivery"
                            description="Here you can manage delivery for your school. "
                            textColor="primary"/>
                <div className="card">
                    <TableHeader onDateChange={handleDateChange} onClearFilters={handleClearFilters}
                                 onSearch={handleSearch}/>
                    <div className="ms-3 me-3 mt-4">
                        {/* Tab Navigation */}
                        <div className="custom-tab-1">
                            <ul className="nav nav-tabs">
                                {/* InDelivery Tab */}
                                <li className="nav-item">
                                    <a
                                        className={`nav-link ${activeTab === 'InDelivery' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('InDelivery')}
                                    >
                                        Delivery
                                    </a>
                                </li>
                                {/* Delivered Tab */}
                                <li className="nav-item">
                                    <a
                                        className={`nav-link ${activeTab === 'Delivered' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('Delivered')}
                                    >
                                        Delivered
                                    </a>
                                </li>
                                {/* Rejected Tab */}
                                <li className="nav-item">
                                    <a
                                        className={`nav-link ${activeTab === 'Rejected' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('Rejected')}
                                    >
                                        Rejected
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Tab Content */}
                        <div className="tab-content">
                            {activeTab === 'InDelivery' && (
                                <div className="tab-pane fade show active" role="tabpanel">
                                    {/* Content for InDelivery Tab */}
                                    <DeliveryTableWithNoSSR
                                        data={inDeliveryOrders}
                                        isSeeButton={true}
                                        isActionButton={true}
                                        actionButtonName={"Received"}
                                        actionButton={handleReceivedOrders}
                                        seeAction={handleSeeAction}
                                        rejectedButton={handleRejectOrders}
                                        isSchool={true}/>
                                </div>
                            )}
                            {activeTab === 'Delivered' && (
                                <div className="tab-pane fade show active" role="tabpanel">
                                    {/* Content for Delivered Tab */}
                                    <DeliveryTableWithNoSSR data={deliveredOrders} isSeeButton={true}
                                                            seeAction={handleSeeAction}/>
                                </div>
                            )}
                            {activeTab === 'Rejected' && (
                                <div className="tab-pane fade show active" role="tabpanel">
                                    {/* Content for Returned Tab */}
                                    <DeliveryTableWithNoSSR data={returnedOrders} isSeeButton={true}
                                                            seeAction={handleSeeAction}/>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>

    )
}
