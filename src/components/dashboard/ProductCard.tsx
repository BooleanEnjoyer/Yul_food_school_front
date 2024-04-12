"use client"

import {Pie} from 'react-chartjs-2';
import {ArcElement, Chart as ChartJS, Legend, Tooltip} from 'chart.js';
import React, {useState} from "react";
import {faBasketShopping, faMagnifyingGlass} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import toast from "react-hot-toast";
import {OverlayTrigger, Tooltip as RBTooltip} from "react-bootstrap";
import Swal from "sweetalert2";

ChartJS.register(ArcElement, Tooltip, Legend);


const delEditTooltip = (
    <RBTooltip id="new-info-tooltip">
        You cannot edit products as long as they are ordered.
    </RBTooltip>
);

const diverseDietTooltip = (
    <RBTooltip id="new-info-tooltip">
        Important Notice: This order includes items that repeat within a 10-day period. Our Diverse Diet Alert
        system is designed to ensure a varied and nutritious meal plan for children.
        Please confirm if you would like to proceed with this order or make adjustments for greater dietary diversity
    </RBTooltip>
);

interface Allergen {
    id: number;
    name: string;
}

interface Ingredient {
    id: number;
    name: string;
}

interface ProductCardProps {
    productName: string;
    price: number;
    imageUrl: string;
    weight: number;
    description: string;
    allergens: Allergen[];
    ingredients: Ingredient[];
    calories: number;
    carbs: number;
    protein: number;
    fats: number;
    fiber: number;
    index?: number;
    editAction?: () => void;
    delAction?: () => void;
    isActionButton?: boolean;
    studentName?: string;
    studentId?: number;
    date?: string;
    refreshListAfterAction?: () => void;
    ordersExist?: boolean;
    canSeeDetails?: boolean;
    canBeEditedOrDeletedReason?: boolean;
    wasOrderedInTheLast10DaysAnd10DaysInFuture?: boolean;
}

interface Product {
    id: number;
    productName: string;
    price: number;
    imageUrl: string;
    weight: number;
    description: string;
    allergens: Allergen[];
    ingredients: Ingredient[];
    calories: number;
    carbs: number;
    protein: number;
    fats: number;
    fiber: number;
    studentName?: string;
    studentId?: number
    date?: string;

}


const ProductCard: React.FC<ProductCardProps> = ({
                                                     productName,
                                                     price,
                                                     imageUrl,
                                                     weight,
                                                     description,
                                                     allergens,
                                                     ingredients,
                                                     calories,
                                                     carbs,
                                                     protein,
                                                     fats,
                                                     fiber,
                                                     index,
                                                     editAction,
                                                     delAction,
                                                     isActionButton,
                                                     studentName,
                                                     studentId,
                                                     date,
                                                     refreshListAfterAction,
                                                     ordersExist,
                                                     canSeeDetails,
                                                     canBeEditedOrDeletedReason,
                                                     wasOrderedInTheLast10DaysAnd10DaysInFuture
                                                 }) => {

    const [showAllAllergens, setShowAllAllergens] = useState(false);
    const [showAllIngredients, setShowAllIngredients] = useState(false);

    const handleShowAllAllergens = () => {
        setShowAllAllergens(!showAllAllergens);
    };

    const handleShowAllIngredients = () => {
        setShowAllIngredients(!showAllIngredients);
    };

    const displayedAllergens = showAllAllergens ? allergens : allergens.slice(0, 3);

    const displayedIngredients = showAllIngredients ? ingredients : ingredients.slice(0, 3);

    const totalGrams = carbs + protein + fats + fiber;
    const carbsPercentage = (carbs / totalGrams) * 100;
    const proteinPercentage = (protein / totalGrams) * 100;
    const fatsPercentage = (fats / totalGrams) * 100;
    const fiberPercentage = (fiber / totalGrams) * 100;

    const addToCart = () => {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const product = {
            productName,
            price,
            imageUrl,
            weight,
            description,
            allergens,
            calories,
            carbs,
            protein,
            fats,
            fiber,
            studentName,
            date,
            studentId,
            id: index
        };

        const isProductInCart = cart.some((item: Product) =>

            item.studentName === studentName &&
            item.date === date
        );

        if (!isProductInCart) {
            if (wasOrderedInTheLast10DaysAnd10DaysInFuture) {
                Swal.fire({
                    title: 'Are you sure?',
                    text: `Do you really want to add ${productName} to the cart?`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Yes, add it!'
                }).then((result) => {
                    if (result.isConfirmed) {
                        cart.push(product);
                        localStorage.setItem('cart', JSON.stringify(cart));
                        toast.success(`Product ${productName} added`);

                        if (refreshListAfterAction) {
                            refreshListAfterAction();
                        }
                    }
                });
            } else {
                cart.push(product);
                localStorage.setItem('cart', JSON.stringify(cart));
                toast.success(`Product ${productName} added`);

                if (refreshListAfterAction) {
                    refreshListAfterAction();
                }
            }
        } else {
            toast.error(`Product ${productName} for ${studentName} on ${date} is already in the cart`);
        }
    };


    const pieChartData = {
        labels: ['Carbs', 'Fats', 'Protein', 'Fiber'],
        datasets: [{
            data: [carbsPercentage, fatsPercentage, proteinPercentage, fiberPercentage],
            backgroundColor: [
                'rgba(245, 76, 32, 0.5)',
                'rgba(47, 76, 221, 0.5)',
                'rgba(43, 193, 85, 0.5)',
                'rgba(255, 215, 0, 0.5)'
            ],
            borderColor: [
                'rgba(245, 76, 32, 0.5)',
                'rgba(47, 76, 221, 0.5)',
                'rgba(43, 193, 85, 0.5)',
                'rgba(255, 215, 0, 0.5)'
            ],
            borderWidth: 1,
        }],
    };

    const pieChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
        }
    };

    const editActionButton = async () => {
        console.log(index, editAction)
        if (index && editAction) {
            localStorage.setItem("mealId", index.toString());
            editAction()
        }
    }

    const delActionButton = async () => {
        if (delAction && index) {
            localStorage.setItem("mealId", index.toString())
            delAction()
        }
    }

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
                                    <div className="col-6  mt-3 align-bottom mb-0 ">
                                        <h4>{productName}</h4>
                                    </div>
                                    <div className="col-6 pe-0 text-end">
                                        {!ordersExist ?
                                            <div>
                                                <button
                                                    className="btn btn-sm light btn-warning w-space-no fs-16 justify-content-center me-3"
                                                    onClick={() => delActionButton()}>
                                                    <i className="fi fi-rr-trash"></i>
                                                </button>
                                                <button
                                                    className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center"
                                                    onClick={() => editActionButton()}>
                                                    <i className="fi fi-rr-pencil"></i>
                                                </button>
                                            </div>
                                            : <></>
                                        }
                                        {
                                            canBeEditedOrDeletedReason && ordersExist ?
                                                <OverlayTrigger placement="right" overlay={delEditTooltip}>
                                                    <button type="button" className="btn btn-xs"><i
                                                        className="fi fi-rs-info text-danger"></i></button>
                                                </OverlayTrigger> : <></>
                                        }
                                        {
                                            canSeeDetails ? <div>
                                                <a
                                                    className="btn btn-sm btn-primary light w-space-no fs-16 justify-content-center me-2 mb-2"
                                                    href={`/dashboard/parents/offers/productDetails/${index}`}>
                                                    <FontAwesomeIcon icon={faMagnifyingGlass}/>
                                                </a>
                                            </div> : <></>
                                        }
                                    </div>
                                </div>
                                <div className="d-table mb-2">
                                    <p className="price float-start d-block">{price.toFixed(2)} zł
                                        <span className="item font-w100"> /{weight}g </span>
                                    </p>
                                </div>
                                {wasOrderedInTheLast10DaysAnd10DaysInFuture ?
                                    <div>
                                        <OverlayTrigger placement="right" overlay={diverseDietTooltip}>
                                            <span className="badge badge-warning light">Diverse Diet Alert</span>
                                        </OverlayTrigger>
                                    </div> :
                                    <div></div>
                                }

                                <p className="text-content mb-3">{description}</p>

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

                                <p className="text-black">Ingredients:&nbsp;&nbsp;
                                    {ingredients && ingredients.length > 0 ?
                                        <>
                                            {displayedIngredients.map(tag => (
                                                <span key={tag.id}
                                                      className={`badge badge-info light me-1 my-1`}>{tag.name}</span>
                                            ))}
                                            {ingredients && ingredients.length > 3 && (
                                                <button onClick={handleShowAllIngredients}
                                                        className={`badge badge-rounded badge-outline-info me-1`}>
                                                    {showAllIngredients ? 'Show Less' : 'Show All'}
                                                </button>
                                            )}
                                        </>
                                        : <span className="badge badge-info light">None</span>
                                    }

                                </p>

                                <div className="row">
                                    <div className="col-5">
                                        <div className='pie-chart-container' style={{height: '100%', width: '100%'}}>
                                            <Pie data={pieChartData} options={pieChartOptions}></Pie>
                                        </div>
                                    </div>
                                    <div className="col-7">
                                        <div className="text-content fs-15"><span
                                            className="text-black">Calories: </span>{calories} kcal
                                        </div>
                                        <div className="mt-4">
                                            <div className="row fs-13">
                                                <div className="col-6 ps-2 pe-1">
                                                    <div><i
                                                        className="fi fi-ss-bullet text-chart-red fs-18"></i> {carbs}g
                                                        Carbs
                                                    </div>
                                                    <div className="mt-3"><i
                                                        className="fi fi-ss-bullet text-chart-green fs-18"></i> {protein}g
                                                        Protein
                                                    </div>
                                                </div>
                                                <div className="col-6 ps-0 pe-1">
                                                    <div><i
                                                        className="fi fi-ss-bullet text-chart-blue fs-18"></i> {fats}g
                                                        Fats
                                                    </div>
                                                    <div className="mt-3"><i
                                                        className="fi fi-ss-bullet text-chart-yellow fs-18"></i> {fiber}g
                                                        Fiber
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {isActionButton ? (
                                    <div className="row mt-2">
                                        <div className="col text-end pe-0">
                                            <button
                                                onClick={addToCart}
                                                className="btn btn-primary w-space-no"
                                            >
                                                <span>Add to cart</span>
                                                <FontAwesomeIcon icon={faBasketShopping} className="ms-3"/>
                                            </button>
                                        </div>
                                    </div>
                                ) : ""}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
