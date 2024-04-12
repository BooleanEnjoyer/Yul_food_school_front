"use client"

import {faDollarSign, faMagnifyingGlass, faXmark} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React, {useState} from "react";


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
    childId: string;
    childName?: string;
}

interface Student {
    firstName: string,
    lastName: string,
}

const OrderCard: React.FC<OrderCardProps> = ({
                                                 id,
                                                 productName,
                                                 price,
                                                 imageUrl,
                                                 allergens,
                                                 index,
                                                 orderState,
                                                 date,
                                                 childId,
                                                 archive = false,
                                                 childName
                                             }) => {

    const [showAllAllergens, setShowAllAllergens] = useState(false);

    const handleShowAllAllergens = () => {
        setShowAllAllergens(!showAllAllergens);
    };
    const displayedAllergens = showAllAllergens ? allergens : allergens.slice(0, 3);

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
                                </div>
                                <div className="d-table mb-2">
                                    <p className="price float-start d-block">{price.toFixed(2)} zł
                                    </p>
                                </div>
                                <div className="d-table mb-2">
                                    <span className="badge badge-info light">{orderState}
                                    </span>
                                </div>
                                <div className="d-flex justify-content-between fs-14 font-w600 text-black">
                                    <div className="row mx-0">
                                        <div className="col-md-6 iconbox mb-4 col-md-3">
                                            <i className="fi fi-sr-user"></i>
                                            <small>Student:</small>
                                            <p> {childName}</p>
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
                                            {allergens.map(tag => (
                                                <span key={tag.id}
                                                      className={`badge badge-info light me-1 my-1`}>{tag.name}</span>
                                            ))}
                                        </>
                                        : <span className="badge badge-info light">None</span>
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderCard;
