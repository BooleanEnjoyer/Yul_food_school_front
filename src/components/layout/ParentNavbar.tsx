import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faBasketShopping, faBars} from '@fortawesome/free-solid-svg-icons';
import React, {FC, useEffect, useState} from 'react';

import {useRouter} from "next/navigation";
import Cart from "@/components/dashboard/Cart";

interface NavbarProps {
    onButtonClick: () => void;
}


const ParentNavbar: FC<NavbarProps> = ({onButtonClick}) => {
    const router = useRouter();
    const [userName, setUserName] = useState('');
    const [isCartOpen, setIsCartOpen] = useState(false);

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    function handleLogout() {
        // Clear local storage
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        localStorage.removeItem('role');
        localStorage.removeItem('studentId');
        localStorage.removeItem('cart');
        localStorage.removeItem('selectedRowData');
        localStorage.removeItem('parentId');
        localStorage.removeItem('menuPositionId');
        localStorage.removeItem('mealId');
        localStorage.removeItem('allergenId');
        localStorage.removeItem('cateringId');
        localStorage.removeItem('resentOrders');
        localStorage.removeItem('ingredientId');
        localStorage.removeItem('schoolId');
        localStorage.removeItem('date');
        localStorage.removeItem('name');
        localStorage.removeItem('menuId');
        localStorage.removeItem('id');
        localStorage.removeItem('address');
        localStorage.removeItem('schoolName')
        // Redirect to the login page or home page
        router.push('/login');

    }

    useEffect(() => {
        const name = localStorage.getItem('name');
        const email = localStorage.getItem('email');
        if (name) {
            setUserName(name);
        } else if (email) {
            setUserName(email);
        }
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [isCartOpen]);


    return (
        <>
            <nav className="navbar w-100 d-flex justify-content-between px-3 flex-sm-row flex-column">
            <div className='d-inline-flex logo-navbar justify-content-sm-center align-content-start col-12 col-sm-auto '>
                <div className="d-flex col-7 col-sm-auto flex-sm-row flex-row-reverse justify-content-between">
                    <img className="logo justify-self-center justify-self-xs-start" src="/images/svg/logo.svg" width="80" alt="FoodSchool Logo"/>
                    <div className="me-3 justify-self-start">
                        <FontAwesomeIcon icon={faBars} id="hamburger-menu" onClick={onButtonClick} />
                    </div>
                </div>
            </div>
                <div className="d-flex align-content-center justify-content-sm-between align-content-sm-between my-3 my-sm-0">
                    <button onClick={toggleCart} className="btn btn-sm light btn-info me-4">
                        <FontAwesomeIcon icon={faBasketShopping}/>
                    </button>
                    <div className="d-flex h-fit me-4">
                        <div className="user-name position-relative">
                            Hello, <strong>{userName}</strong>
                        </div>
                    </div>
                    <button onClick={handleLogout}
                            className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center mr-1">
                        <i className="fi fi-br-power"></i>
                    </button>
                </div>
            </nav>
            <Cart isOpen={isCartOpen} onClose={toggleCart}/>
        </>

    )
}

export default ParentNavbar;
