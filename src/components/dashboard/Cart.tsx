import React, {useEffect, useState} from 'react';
import {addOrder} from "@/app/services/parentService";
import toast from "react-hot-toast";
import useCheckoutModal from "@/app/hooks/useCheckoutModal";

// import { Product } from './ProductCard'; // adjust the path as necessary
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

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
}

const Cart: React.FC<CartProps> = ({isOpen, onClose}) => {
    const useCheckout = useCheckoutModal();
    const [cartItems, setCartItems] = useState<Product[]>([]);
    const [sortMethod, setSortMethod] = useState<'date' | 'price' | 'studentName'>('date');
    const [selectedItems, setSelectedItems] = useState<
        Product[]
    >([]);
    const [showCheckoutModal, setShowCheckoutModal] = useState(false);

    const getSortedCartItems = () => {
        return [...cartItems].sort((a, b) => {
            switch (sortMethod) {
                case 'date':
                    return new Date(a.date || 0).getTime() - new Date(b.date || 0).getTime();
                case 'price':
                    return a.price - b.price;
                case 'studentName':
                    return (a.studentName || '').localeCompare(b.studentName || '');
                default:
                    return 0;
            }
        });
    };

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(items);
        setSelectedItems(items);
    }, [isOpen]);

    const createCompositeKey = (item: Product) => ({
        id: String(item.id),
        studentId: String(item.studentId),
        date: item.date || '',
    });

    const handleCheckboxChange = (item: Product) => {
        if (selectedItems.some(
            selectedItem =>
                selectedItem.id === item.id &&
                selectedItem.studentId === item.studentId &&
                selectedItem.date === item.date
        )) {
            setSelectedItems(selectedItems.filter(
                selectedItem =>
                    selectedItem.id !== item.id ||
                    selectedItem.studentId !== item.studentId ||
                    selectedItem.date !== item.date
            ));
        } else {
            setSelectedItems([...selectedItems, item]);
        }
    };


    const removeFromCart = (item: Product) => {
        const updatedItems = cartItems.filter(
            cartItem =>
                cartItem.id !== item.id ||
                cartItem.studentId !== item.studentId ||
                cartItem.date !== item.date
        );
        setCartItems(updatedItems);
        localStorage.setItem('cart', JSON.stringify(updatedItems));
        setSelectedItems(
            selectedItems.filter(
                selectedItem =>
                    selectedItem.id !== item.id ||
                    selectedItem.studentId !== item.studentId ||
                    selectedItem.date !== item.date
            )
        );
    };

    const handleSubmit = async () => {
        console.log("Selected products IDs:", selectedItems);

        const updatedCartItems = cartItems.filter(
            cartItem =>
                !selectedItems.some(
                    selectedItem =>
                        selectedItem.id === cartItem.id &&
                        selectedItem.studentId === cartItem.studentId &&
                        selectedItem.date === cartItem.date
                )
        );
        localStorage.setItem('cart', JSON.stringify(updatedCartItems));
        setCartItems(updatedCartItems);

        const newOrders = [];
        const token = localStorage.getItem('token');
        const id = localStorage.getItem('id');
        if (token && id) {
            for (const item of selectedItems) {
                if (item.studentId && item.id && item.date) {
                    try {
                        const response = await addOrder(
                            id,
                            token,
                            item.studentId.toString(),
                            item.id.toString(),
                            item.date
                        );
                        console.log("Order created:", response);
                        if (response && response.mealOrders && response.mealOrders.length > 0) {
                            newOrders.push({
                                ...item,
                                id: response.mealOrders[0].mealOrderId
                            });

                            toast.success(`Order for ${item.studentName} on ${item.date} created`);
                        }
                    } catch (error) {
                        console.error("Error creating order:", error);
                        console.log(item.id.toString(),)
                        toast.error("You already have order for this day ")
                    }
                }
            }
        }

        if (newOrders.length > 0) {
            localStorage.setItem('recentOrders', JSON.stringify(newOrders));
            setShowCheckoutModal(true); // Show the checkout modal
        }

        useCheckout.onOpen()
        setSelectedItems([]);
        onClose()
    };

    if (!isOpen) {
        return null;
    }

    const sortedItems = getSortedCartItems();

    const isItemSelected = (item: Product) => {
        return selectedItems.some(
            selectedItem =>
                selectedItem.id === item.id &&
                selectedItem.studentId === item.studentId &&
                selectedItem.date === item.date
        );
    };

    // Calculate the subtotal for selected items only
    const subtotal = cartItems.reduce((total, item) => {
        if (isItemSelected(item)) {
            return total + item.price;
        }
        return total;
    }, 0);


    // Example: Define tax and shipping costs
    const taxRate = 0.1; // 10% tax
    const shippingCost = subtotal > 500 ? 0 : 20; // Free shipping for orders over $500
    const taxAmount = subtotal * taxRate;
    const total = subtotal + taxAmount + shippingCost;

    return (
        <div className="cart-overlay">
            <div className="cart-content">
                <div className="container p-3 rounded cart">
                    <div className="row no-gutters">
                        <div className="product-details me-2">
                            <div className="d-flex flex-row align-items-center">
                                <button onClick={onClose} className="btn p-0">
                                    <i className="fi fi-rr-arrow-left mt-1"></i>
                                    <span className="ms-2">Continue Shopping</span>
                                </button>
                            </div>
                            <hr/>
                            <h6 className="mb-0">Shopping cart</h6>
                            <div className="d-flex justify-content-between">
                                <span>You have {cartItems.length} items in your cart</span>
                                {/*<div className="d-flex flex-row align-items-center">*/}
                                {/*    <span className="text-black-50">Sort by:</span>*/}
                                {/*    <div className="price ms-2">*/}
                                {/*        <button onClick={() => setSortMethod('date')}>Sort by Date</button>*/}
                                {/*        <button onClick={() => setSortMethod('price')}>Sort by Price</button>*/}
                                {/*        <button onClick={() => setSortMethod('studentName')}>Sort by Student Name</button>*/}

                                {/*    </div>*/}
                                {/*</div>*/}
                            </div>
                            <div className="cart-items-container">
                                {sortedItems.map(item => (
                                    <div key={`${item.id}-${item.date}-${item.studentName}`}
                                         className=" justify-content-between align-items-center mt-3 p-2 items rounded">
                                        <div className="row m-0">
                                            <div className="col-6" style={{height: '150px', width: '200px'}}>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedItems.some(
                                                        selectedItem =>
                                                            selectedItem.id === item.id &&
                                                            selectedItem.studentId === item.studentId &&
                                                            selectedItem.date === item.date
                                                    )}
                                                    onChange={() => handleCheckboxChange(item)}
                                                />
                                                <img src={item.imageUrl} alt={`${item.productName}`}
                                                     className="menu-image"/>
                                            </div>
                                            <div className="col-6">
                                                <div
                                                    className="font-weight-bold d-block text-black mb-2">
                                                    <div className="row">
                                                        <div className="col-9">
                                                            {item.productName}
                                                        </div>

                                                        <div className="col-3">
                                                            <i className="fi fi-rr-trash ms-3"
                                                               onClick={() => removeFromCart(item)}></i>
                                                        </div>
                                                    </div>

                                                </div>
                                                <div className="ms-2">
                                                    <i className="fi fi-sr-user me-2"></i> {item.studentName}</div>
                                                <div className="ms-2">
                                                    <i className="fi fi-sr-calendar me-2"></i> {item.date}
                                                </div>
                                                <div className="ms-3 mt-3">
                                                    Price:
                                                    <span
                                                        className="text-blue fs-20 font-w600 ms-3 mt-3">{item.price} zł</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="row">
                                <div className="cart-summary p-3 pt-0">
                                    <h6>Cart Summary</h6>
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item d-flex justify-content-between align-items-center p-md-0">
                                            Subtotal
                                            <span className="text-black">${subtotal.toFixed(2)}</span>
                                        </li>
                                    </ul>
                                    <button className="btn btn-primary btn-block mt-1" onClick={handleSubmit}>Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )


};

export default Cart;
