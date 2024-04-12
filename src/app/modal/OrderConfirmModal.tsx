"use client"
import Modal from "./Modal";
import {useEffect, useState} from "react";
import useOrderConfirmModal from "../hooks/useOrderDetailsModal";
import {addOrder, getChildNameAndSurname, getMenuPosition} from "@/app/services/parentService";
import OfferDetails from "@/components/dashboard/OfferDetails";

type Allergen = {
    id: number;
    name: string;
}

type Ingredient = {
    id: number;
    name: string;
    description: string,
}


type Meal = {
    id: number,
    name: string,
    description: string,
    imagePath: string,
    price: number,
    weight: number;
    calories: number;
    carbs: number;
    protein: number;
    fats: number;
    fiber: number;
    allergens: Allergen[];
    ingredients: Ingredient[];
    active: boolean;
    canBeEditedOrDeleted: boolean;
}
interface MenuPosition {
    id: number,
    maxNumberOfMeals: number,
    meal: Meal,
    menuId: number,
    canBeEditedOrDeleted: boolean;
}
interface OrderInfoProps {
}

const OrderConfirmModal: React.FC<OrderInfoProps> = () => {
    const useOrderConfirm = useOrderConfirmModal();
    const [studentData, setStudentData] = useState<string | null>(null);
    const [offerData, setOfferData] = useState<MenuPosition | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [done, setDone] = useState(false);
    const [date, setDate] = useState('');

    const handleSubmit = async () => {
        const id = localStorage.getItem('id'); // Replace with actual key
        const token = localStorage.getItem('token'); // Replace with actual key
        const childId = localStorage.getItem('studentId'); // Replace with actual key
        const menuPositionId = localStorage.getItem('studentId'); // Replace with actual key
        const date = localStorage.getItem('date'); // Replace with actual key

        setIsLoading(true);
        try {
            if (id && token && childId && menuPositionId && date) {
                const response = await addOrder(id, token, childId, menuPositionId, date);
                console.log('Menu position:', response);
                setDone(true)
                setSuccess(true)
            } else {
                setDone(true)
                setSuccess(false)
                throw Error("id or token is not valid");
            }
            setTimeout(()=>{useOrderConfirm.onClose()},2500);
        } catch (error) {
            console.error('Error adding student:', error);
            // Handle error
        }
    };

    const getStudent = async () => {
        const id = localStorage.getItem('id'); // Replace with actual key
        const token = localStorage.getItem('token'); // Replace with actual key
        const childId = localStorage.getItem('studentId'); // Replace with actual key
        const menuPositionId = localStorage.getItem('studentId'); // Replace with actual key
        const date = localStorage.getItem('date'); // Replace with actual key

        try {
            if (id && token && childId) {
                const response = await getChildNameAndSurname(id, token, childId);
                setStudentData(response);
            } else {
                throw Error("id or token is not valid");
            }
            // handle closing of modal and other operations post submission
        } catch (error) {
            console.error('Error getting student:', error);
            // Handle error
        }
    };

    const getAll = async () => {
        const menuPositionId = localStorage.getItem('studentId'); // Replace with actual key
        getStudent();
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token && menuPositionId) {
            try {
                console.log(menuPositionId);
                const data = await getMenuPosition(id, token, menuPositionId);
                setOfferData(data)
                console.log(data)
            } catch (error) {
                console.error(error);
            }
        } else {
            console.error("id or token is not valid");
        }
    };

    useEffect(() => {

        const date = localStorage.getItem('date'); // Replace with actual key
        if (date){
            setDate(date);
        }
        getAll();
    }, [useOrderConfirm.isOpen]); // Add dependency on the modal open state

    const bodyContent = (
        <div className="basic-form">
            {!done ?
                <form onSubmit={handleSubmit}>
                    <h3 className="text-black fw-bold">Order confirmation</h3>
                    <div className="card">
                        <div className="card-body">
                            <div className="form-group mb-3">
                                <p>Selected Student: {studentData}</p>
                            </div>
                            <label className="mb-1 text-black">Date for Order: <span className="fw-bold">{date}</span></label>

                        </div>
                    </div>
                    <div className="row">
                        <OfferDetails
                            id={offerData?.id ?? 0}
                            imagePath={offerData?.meal.imagePath ?? ''}
                            name={offerData?.meal.name ?? ''}
                            price={offerData?.meal.price ?? 0}
                            weight={offerData?.meal.weight ?? 0}
                            description={offerData?.meal.description ?? ''}
                            allergens={offerData?.meal.allergens ?? []}
                            ingredients={offerData?.meal.ingredients ?? []}
                            calories={offerData?.meal.calories ?? 0}
                            carbs={offerData?.meal.carbs ?? 0}
                            protein={offerData?.meal.protein ?? 0}
                            fats={offerData?.meal.fats ?? 0}
                            fiber={offerData?.meal.fiber ?? 0}
                            addToCart={false}
                        />
                    </div>
                </form>
                :
                <div>
                    {success ?
                        <h3 className="text-black fw-bold">Success!</h3> :
                        <h3 className="text-black fw-bold">Failure!</h3>
                    }
                </div>

            }
        </div>
    );

    return (
        <Modal
            disabled={isLoading}
            isOpen={useOrderConfirm.isOpen}
            title="Order confirmation"
            actionLabel="Submit"
            onClose={useOrderConfirm.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="lg"
        />
    );
}

export default OrderConfirmModal;
