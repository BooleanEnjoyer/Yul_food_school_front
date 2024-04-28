"use client"

import React, {useState} from "react";
import {OverlayTrigger, Tooltip as RBTooltip} from "react-bootstrap";


interface MenuCardProps {
    menuName: string;
    productList: { img: string; quantity: string; name: string }[];
    startDate: string;
    endDate: string;
    index?: number;
    editAction?: () => void;
    delAction?: () => void;
    ordersExist: boolean;
}

const delEditTooltip = (
    <RBTooltip id="new-info-tooltip">
        You cannot edit menu as long as they are have ordered products.
    </RBTooltip>
);

const MenuCard: React.FC<MenuCardProps> = ({
                                               menuName,
                                               productList,
                                               startDate,
                                               endDate,
                                               index,
                                               editAction,
                                               delAction,
                                               ordersExist
                                           }) => {

    const [showAll, setShowAll] = useState(false);

    const toggleShowAll = () => setShowAll(!showAll);

    const editActionButton = async () => {
        if (editAction && index) {
            localStorage.setItem("menuId", index.toString())
            editAction()
        }
    }

    const delActionButton = async () => {
        if (delAction && index) {
            localStorage.setItem("menuId", index.toString())
            delAction()
        }
    }

    return (
        <div className="card">
            <div className="card-body">
                <div className="row">
                    <div
                        className="col-xl-6 col-lg-6 col-md-6 col-xxl-5 d-flex align-items-center justify-content-center">
                        {/*<img src={imageUrl} alt={productName} className="product-image"/>*/}
                        <div className="row gx-0">
                            {Array.from({length: 4}).map((_, index) => {
                                const product = productList[index % productList.length]; // Cycle through productList
                                return (
                                    <div className="col-6" style={{height: '150px'}} key={index}>
                                        <img src={product.img} alt={`Product ${index + 1}`} className="menu-image"/>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-md-6 col-xxl-7 col-sm-12">
                        <div className="product-detail-content">
                            <div className="new-arrival-content">
                                <div className="row">
                                    <div className="col-7 mt-3 align-bottom mb-0 fs-14 font-w300 text-black">
                                        Menu:
                                        <div className="fs-16 font-w600 text-black">{menuName}</div>
                                    </div>

                                    <div className="col-5 pe-0 text-end">
                                        <button
                                            className="btn btn-sm light btn-warning w-space-no fs-16 justify-content-center me-3"
                                            onClick={() => delActionButton()}>
                                            <i className="fi fi-rr-trash"></i>
                                        </button>
                                        {
                                            !ordersExist ?
                                                <button
                                                    className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center"
                                                    onClick={() => editActionButton()}>
                                                    <i className="fi fi-rr-pencil"></i>
                                                </button>
                                                : <OverlayTrigger placement="right"
                                                                  overlay={delEditTooltip}>
                                                    <button type="button" className="btn btn-xs"><i
                                                        className="fi fi-rs-info text-danger"></i></button>
                                                </OverlayTrigger>

                                        }
                                    </div>

                                </div>
                                <div className="mb-2 ms-2 mt-4 fs-14 font-w400 ">
                                    <div className="mb-3 text-black">Product list:</div>
                                    <div className="ms-2">
                                        {productList.slice(0, showAll ? productList.length : 3).map((product, index) => (
                                            <div className="mb-2" key={index}>
                                                <div className="row">
                                                    <div className="col-5 fs-12">
                                                        {product.quantity}
                                                    </div>
                                                    <div className="col-7 ms-0 ps-0 me-0 pe-0 fs-14">
                                                        {product.name}
                                                    </div>
                                                </div>

                                            </div>
                                        ))}
                                        {productList.length > 3 && (
                                            <div className="row">
                                                <div className='text-blue cursor-pointer font-w600'>
                                                    <div onClick={toggleShowAll}>
                                                        {showAll ? `Show less` : `In total, ${productList.length} items - show all`}                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="row fs-14 mt-3">
                                    <div className="col-6">
                                        <span className="text-black"> Start date: </span> {startDate}
                                    </div>
                                    <div className="col-6">
                                        <span className="text-black">  End date: </span> {endDate}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MenuCard;
