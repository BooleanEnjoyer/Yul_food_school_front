import React from 'react';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBasketShopping, faMagnifyingGlass} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

interface CarouselItemProps {
    numberOfOrders: number;
    // addToCart: () => void;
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
    index?: number;
    editAction?: () => void;
    delAction?: () => void;
    isNotEdit?: boolean;
    isActionButton?: boolean;
    studentName?: string;
    studentId?: number;
    date?: string;
    refreshListAfterAction?: () => void;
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

interface Allergen {
    id: number;
    name: string;
}


const CarouselItem: React.FC<CarouselItemProps> = ({
                                                       numberOfOrders,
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
                                                       index,
                                                       editAction,
                                                       delAction,
                                                       isNotEdit,
                                                       isActionButton,
                                                       studentName,
                                                       studentId,
                                                       date,
                                                       refreshListAfterAction
                                                   }) => {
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
                cart.push(product);
                localStorage.setItem('cart', JSON.stringify(cart));
                toast.success(`Product ${productName} added`);

                if (refreshListAfterAction) {
                    refreshListAfterAction();
                }
            } else {
                toast.error(`Product for ${studentName} on ${date} is already in the cart`);
            }
        };


        return (

            <div className="card mb-2">
                <div className="card-body">
                    <div className="new-arrival-product">
                        <div className="justify-content-center">
                            {/*<img width="200px" height="150px" src={imageUrl} alt={productName}/>*/}
                        </div>
                        <div className="new-arrival-content mt-3">
                            <div className='row'>
                                <div className="col-9">
                                    <h4>{productName}</h4>
                                </div>
                                <div className='col-3'>
                                    <div>
                                        <a
                                            className="btn btn-sm btn-primary light w-space-no fs-16 justify-content-center me-2 mb-2"
                                            href={`/dashboard/parents/offers/productDetails/${index}`}>
                                            <FontAwesomeIcon icon={faMagnifyingGlass}/>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <p>Number of orders: {numberOfOrders}</p>
                            <div className="row">
                                <div className="col-6">
                                    <span className="price float-start d-block ">{price} zł</span>
                                </div>
                                <div className="col-6 d-flex justify-content-end">
                                    <button
                                        onClick={addToCart}
                                        className="btn btn-sm  btn-primary w-space-no"
                                    >
                                        <FontAwesomeIcon icon={faBasketShopping}/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

;

export default CarouselItem;
