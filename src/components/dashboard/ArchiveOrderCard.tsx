"use client"

import {faDollarSign, faMagnifyingGlass, faXmark} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React, {useState} from "react";
import {OverlayTrigger, Tooltip} from "react-bootstrap";
import toast from "react-hot-toast";
import useCheckoutModal from "@/app/hooks/useCheckoutModal";
import {addOrder, cancelMealOrders} from "@/app/services/parentService";
import {acceptMealOrders} from "@/app/services/cateringService";


interface Allergen {
    id: number;
    name: string;
}

interface OrderCardProps {
    id: number;
    productName: string;
    price: number;
    imageUrl: string;
    allergens: Allergen[];
    index?: number;
    orderState: string;
    archive?: boolean;
    mode?: string;
    date: string;
    studentId: string;
    studentName?: string;
    weight?: string,
    description?: string,
    calories?: string,
    carbs?: string,
    protein?: string,
    fats?: string,
    fiber?: string,
    refreshListAfterAction?: () => void,
    mealOrderId: number
}

interface Product {
    id: number;
    productName: string;
    price: number;
    imageUrl: string;
    weight: number;
    description: string;
    allergens: Allergen[];
    calories: number;
    carbs: number;
    protein: number;
    fats: number;
    fiber: number;
    studentName?: string;
    studentId?: number
    date?: string;
}

const newOrderTooltip = (
    <Tooltip id="new-info-tooltip">
        <strong>Important:</strong> Please note that this order is currently marked as <code>NEW </code> .
        For the order to be processed and delivered to your child, it must be paid for.
        Unpaid orders will not be prepared or delivered.
        Ensure that payment is made within <strong>24 hours</strong> of placing the order
        to avoid any delays or inconveniences. Your prompt action is appreciated to
        ensure a smooth service for your child.
    </Tooltip>
);

const ArchiveOrderCard: React.FC<OrderCardProps> = ({
                                                        id,
                                                        productName,
                                                        price,
                                                        imageUrl,
                                                        allergens,
                                                        orderState,
                                                        date,
                                                        studentName,
                                                        studentId,
                                                        weight,
                                                        description,
                                                        calories,
                                                        carbs,
                                                        protein,
                                                        fats,
                                                        fiber,
                                                        mealOrderId,
                                                        refreshListAfterAction,
                                                    }) => {

    const useCheckout = useCheckoutModal();
    const [showAllAllergens, setShowAllAllergens] = useState(false);
    const handleShowAllAllergens = () => {
        setShowAllAllergens(!showAllAllergens);
    };
    const displayedAllergens = showAllAllergens ? allergens : allergens.slice(0, 3);

    const handlePayment = async () => {
        const newOrders = {
            id,
            productName,
            price,
            imageUrl,
            allergens,
            orderState,
            date,
            studentName,
            studentId,
            weight,
            description,
            calories,
            carbs,
            protein,
            fats,
            fiber,
        };
        localStorage.setItem('recentOrders', JSON.stringify([newOrders]));
        useCheckout.onOpen()
    };

    const handleCancelOrders = async () => {
        const idUser = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (idUser && token) {
            try {
                const result = await cancelMealOrders(idUser, [id], token);
                if (refreshListAfterAction) {
                    refreshListAfterAction();
                }
            } catch (error) {
                // Handle any errors from the acceptance attempt here
            }
        } else {
            console.error('Authentication token is missing or no order IDs to accept');
        }
    };
    return (
        <div className="card">
            <div className="card-body">
                <div className="row">
                    <div
                        className="col-xl-6 col-lg-6 col-md-6 col-xxl-5 d-flex align-items-center justify-content-center">
                        <img src={imageUrl} alt={productName} className="product-image"/>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-md-6 col-xxl-7 col-sm-12">
                        <div className="product-detail-content">
                            <div className="new-arrival-content">
                                <div className="row">
                                    <div className="col-7 mt-3 align-bottom mb-0 fs-16 font-w600 text-black">
                                        {productName}
                                    </div>

                                    <div className="col-5 pe-0 text-end">
                                        <a
                                            className="btn btn-sm btn-primary light w-space-no fs-16 justify-content-center me-2 mb-2"
                                            href={`/dashboard/parents/archive/orderDetails/${id}`}>
                                            <FontAwesomeIcon icon={faMagnifyingGlass}/>
                                        </a>
                                    </div>

                                </div>
                                <div className="mb-3 mt-2">
                                    <span className="badge badge-info light">{orderState}
                                    </span>
                                    {orderState == 'NEW' ?
                                        <OverlayTrigger placement="right" overlay={newOrderTooltip}>
                                            <button type="button" className="btn btn-xs"><i
                                                className="fi fi-rs-info text-danger"></i></button>
                                        </OverlayTrigger> : ""}
                                </div>
                                <div className="d-table mb-4 fs-20 font-w600">
                                    <p className="price float-start d-block">{price.toFixed(2)} zł
                                    </p>
                                </div>
                                <div className="d-flex justify-content-between fs-14 font-w600 text-black">
                                    <div className="row mx-0">
                                        <div className="col-md-6 iconbox mb-4 col-md-3">
                                            <i className="fi fi-sr-user"></i>
                                            <small>Student:</small>
                                            <p> {studentName}</p>
                                        </div>
                                        <div className=" col-md-6 iconbox col-md-3">
                                            <i className="fi fi-sr-calendar-clock"></i>
                                            <small>Date:</small>
                                            <p>{date}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-black">Allergies:&nbsp;&nbsp;
                                    {allergens && allergens.length > 0 ?
                                        <>
                                            {displayedAllergens.map(tag => (
                                                <span key={tag.id}
                                                      className={`badge badge-info light me-1 my-1`}>{tag.name}</span>
                                            ))}
                                            {allergens && allergens.length > 3 && (
                                                <button onClick={handleShowAllAllergens}
                                                        className={`badge badge-rounded badge-outline-info me-1`}>
                                                    {showAllAllergens ? 'Show Less' : 'Show All'}
                                                </button>
                                            )}
                                        </>
                                        : <span className="badge badge-info light">None</span>
                                    }
                                </p>
                                {orderState == 'NEW' ? <div className="text-end mt-2">
                                        <button
                                            className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center me-2 mb-2"
                                            onClick={handlePayment}>
                                            <FontAwesomeIcon icon={faDollarSign}/>

                                            <span className="ms-1">Pay Order</span>
                                        </button>

                                        <button
                                            className="btn btn-sm btn-warning light btn-info w-space-no fs-16 justify-content-center me-2 mb-2"
                                            onClick={handleCancelOrders}
                                        >
                                            <FontAwesomeIcon icon={faXmark}/>
                                            <span className="ms-1">Cancel</span>
                                        </button>
                                    </div>
                                    : <></>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ArchiveOrderCard;
