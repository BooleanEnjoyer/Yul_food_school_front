"use client"
import PageHeader from "@/components/dashboard/PageHeader";
import React, {FormEvent, useEffect, useState} from "react";
import {getCalendar, getChildren, getMenuPositions, getRecommendations} from "@/app/services/parentService";
import Select from 'react-select';
import ProductCard from "@/components/dashboard/ProductCard";
import CarouselItem from "@/components/dashboard/CarouselItem";
import {useRouter} from "next/navigation";
import ReactDatePicker from "react-datepicker";
import toast from "react-hot-toast";

type Parent = {
    students: Student[],
}
type StudentCard = {
    id: number,
    creationDate: string,
    expirationDate: string,
    secret: string,
    active: boolean
}
type Allergy = {
    id: number,
    name: string,
}
type Student = {
    id: number,
    personalIdNumber: string,
    firstName: string,
    lastName: string,
    dateOfBirth: string,
    parentId: number,
    allergens: Allergy[],
    enabled: boolean,
    schoolName: string,
    studentCard: StudentCard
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
    active: boolean;
}

interface Ingredient {
    id: number;
    name: string;
    description: string;
    mealsIds: number[];
}

interface Allergen {
    id: number;
    name: string;
}

interface MenuPosition {
    id: number;
    maxNumberOfMeals: number;
    meal: Meal;
    menuId: number;
    numberOfOrders?: number;
    days?: number;
    wasOrderedInTheLast10DaysAnd10DaysInFuture?: boolean;
}

interface RecommendationsMenuPosition {
    menuPosition: MenuPosition;
    numberOfOrders: number;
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

interface MealOrderCalendar {
    studentId: number;
    mealOrderDates: string[];
}


export default function Offers() {
    const router = useRouter();
    const [menuPositions, setMenuPositions] = useState<MenuPosition[] | null>(null);
    const [recommendations, setRecommendations] = useState<RecommendationsMenuPosition[] | null>(null);
    const [childrenData, setChildrenData] = useState<Student[] | null>(null);
    const [selectedChild, setSelectedChild] = useState<Student | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [date, setDate] = useState('');
    const [disabledDates, setDisabledDates] = useState<Date[]>([]);

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value);
    const [areFiltersVisible, setAreFiltersVisible] = useState(true);
    const [isSubmit, setIsSubmit] = useState(false);

    const toggleFilters = () => {
        if (selectedChild != null && date !== '') {
            setAreFiltersVisible(!areFiltersVisible);
        }
    }


    // const fetchOrdersForSelectedChild = async (childId) => {
    //     const id = localStorage.getItem('id');
    //     const token = localStorage.getItem('token');
    //     if (id && token) {
    //         try {
    //             const responseOrders = await getOrders(id, token);
    //             console.log(responseOrders)
    //             const nonCancelledDates = responseOrders
    //                 .filter(order => order.orderState !== "CANCEL" && order.student.id === childId.toString())
    //                 .map(order => new Date(order.date));
    //             setDisabledDates(nonCancelledDates);
    //         } catch (error) {
    //             console.error("Error fetching orders: ", error);
    //         }
    //     } else {
    //         console.error("id or token is not valid");
    //     }
    // };

    const getAllChildren = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');

        if (id && token) {
            try {
                let data = await getChildren(id, token);
                setChildrenData(data);
            } catch (error) {
                console.error("Error fetching student data:", error);
            }
        } else {
            console.error("id or token is not valid");
        }
    };
    const childOptions = childrenData?.map((student) => ({
        value: student.id.toString(),
        label: `${student.firstName} ${student.lastName}`,
    }));

    const isSelectionComplete = () => {
        return selectedChild != null && date !== '' && isSubmit;
    };

    const handleSelect = async (selectedOption: { value: string; label: string } | null) => {
        const selectedStudent = selectedOption
            ? childrenData?.find((student) => student.id.toString() === selectedOption.value) ?? null
            : null;
        setSelectedChild(selectedStudent);
        localStorage.setItem("studentId", selectedStudent?.id.toString() || '');

        if (selectedStudent) {
            await fetchMealOrderDatesForSelectedChild(selectedStudent.id);
        }
    };

    const fetchMealOrderDatesForSelectedChild = async (childId: number) => {
        try {
            const id = localStorage.getItem('id');
            const token = localStorage.getItem('token');

            if (id && token) {
                const allChildrenMealOrders: MealOrderCalendar[] = await getCalendar(id, token);
                const selectedChildMealOrders = allChildrenMealOrders.filter(order => order.studentId === childId);

                const disabledDates = selectedChildMealOrders.flatMap(order =>
                    order.mealOrderDates.map(dateStr => new Date(dateStr))
                );
                setDisabledDates(disabledDates);
            }

        } catch (error) {
            console.error("Error fetching meal order dates: ", error);
        }
    };

    const featMenuPosition = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const studentId = localStorage.getItem('studentId');
        if (id && token && studentId) {
            const responseMenus = await getMenuPositions(id, token, studentId, date)
                .then(data => setMenuPositions(data))
                .catch(error => console.error("Error fetching menus: ", error));
            console.log('Menus displayed:', menuPositions);
        } else {
            throw Error("id or token is not valid")
        }
    }

    const featRecommendations = async (id: string, token: string, studentId: string, date: string) => {
        const recommendationsResponse = await getRecommendations(id, token, studentId, date)
            .then(data => setRecommendations(data))
            .catch(error => console.error("Error fetching recommended menus: ", error));

    }
    const handleFiltersSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const studentId = localStorage.getItem('studentId');

        const dateObj = new Date(date);
        const today = new Date();
        if (dateObj < today) {
            toast.error("You cannot order for a date in the past!");
            localStorage.removeItem("date");
            return
        }
        if (disabledDates.some(disabledDate =>
            dateObj.getDate() === disabledDate.getDate() &&
            dateObj.getMonth() === disabledDate.getMonth() &&
            dateObj.getFullYear() === disabledDate.getFullYear())) {
            toast.error("You already have an order for this date!");
            localStorage.removeItem("date");
            return
        }

        localStorage.setItem("date", date);
        if (selectedChild != null && date !== '') {
            if (id && token && studentId) {
                await featMenuPosition()
                toggleFilters()
                console.log('Menus recommended:', recommendations);
                await featRecommendations(id, token, studentId, date)
                console.log('Menus recommended:', recommendations);

                setIsSubmit(true)

                console.log('Menus recommended:', recommendations);
            } else {
                throw Error("id or token is not valid")
            }
        }
    }

    useEffect(() => {
        getAllChildren();
    }, []);

    const customSelectStyles = {
        control: (baseStyles: any, state: any) => ({
            ...baseStyles,
            borderColor: state.isFocused ? '#2f4cdd' : '#e6e6e6',
            '&:hover': {
                borderColor: state.isFocused ? '#fff' : '#fff',
            },
            minHeight: '3.5rem',
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            padding: '2px 8px',
        }),
    };

    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 2
    };

    function getFirstAvailableDate() {
        let currentDate = getMinDate();
        while (!isDateAvailable(currentDate)) {
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return currentDate;
    }

    function isDateAvailable(date: any) {
        return !disabledDates.some(disabledDate =>
            date.getDate() === disabledDate.getDate() &&
            date.getMonth() === disabledDate.getMonth() &&
            date.getFullYear() === disabledDate.getFullYear());
    }

    function getMinDate() {
        const today = new Date();
        const twoDaysAhead = new Date(today);
        twoDaysAhead.setDate(twoDaysAhead.getDate() + 2);
        return twoDaysAhead;
    }
    return (
        <div>
            {areFiltersVisible ? (
                <PageHeader
                    name="Offer List"
                    description="Here you can see offers from caterings"
                    textColor="primary"/>) : ""}
            {!areFiltersVisible ? (
                <div className="row mb-2 mt-3 ms-1">
                    <div className="col-md-9">
                        <div className="row mx-0">
                            <div className="iconbox mb-4 col-md-3">
                                <i className="fi fi-sr-user"></i>
                                <small>Student:</small>
                                <p> {`${selectedChild!.firstName} ${selectedChild!.lastName}`}</p>
                            </div>
                            <div className="iconbox col-md-3">
                                <i className="fi fi-sr-calendar-clock"></i>
                                <small>Date:</small>
                                <p>{date}</p>
                            </div>
                        </div>
                    </div>
                    <div className=' col-md-3 text-end ms-0 mb-2'>
                        <button onClick={toggleFilters} className="btn tp-btn-light btn-info pe-0 ps-0 pt-0 pb-0">
                            <i className="fi fi-sr-filter fs-26 text-blue"></i>
                        </button>
                    </div>
                </div>
            ) : ""}

            {areFiltersVisible && (
                <div className="card">
                    <div className="card-body">
                        <form className="row"
                              onSubmit={handleFiltersSubmit}
                        >
                            <div className="row">
                                <div className="col-md-9">
                                    <div className="text-start login-text mb-4 fs-22 font-w500 text-black">Set filters
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className='text-end'>
                                        <button onClick={toggleFilters}
                                                className="btn tp-btn-light btn-info pe-0 ps-0 pt-0 pb-0">
                                            {areFiltersVisible ?
                                                <i className="fi fi-sr-circle-xmark fs-26 text-blue"></i>
                                                : <i className="fi fi-sr-filter fs-26 text-blue"></i>}
                                        </button>
                                    </div>

                                </div>
                            </div>


                            <div className="col-md-5">
                                <div className="form-group mb-3">
                                    <label className="mb-1 text-black">Choose child<span
                                        className="required">*</span></label>

                                    <Select styles={customSelectStyles}
                                            value={selectedChild ? {
                                                value: selectedChild.id.toString(),
                                                label: `${selectedChild.firstName} ${selectedChild.lastName}`
                                            } : null}
                                            onChange={(selectedOption: {
                                                value: string;
                                                label: string
                                            } | null) => handleSelect(selectedOption)}
                                            options={childOptions}
                                            placeholder="Select a student..."
                                    />
                                    {childrenData?.length === 0 && <p>No students found.</p>}
                                </div>
                            </div>
                            <div className="col-md-5">
                                <div className="mb-3">
                                    <label className="mb-1 text-black">Date for Order</label>
                                    {/*<input*/}
                                    {/*    type="date"*/}
                                    {/*    className="form-control"*/}
                                    {/*    value={date}*/}
                                    {/*    onChange={handleDateChange}*/}
                                    {/*    min={(() => {*/}
                                    {/*        const today = new Date();*/}
                                    {/*        const twoDaysAhead = new Date(today);*/}
                                    {/*        twoDaysAhead.setDate(twoDaysAhead.getDate() + 2); // Adding two days*/}
                                    {/*        return twoDaysAhead.toISOString().split('T')[0];*/}
                                    {/*    })()}// Setting max date to today*/}
                                    {/*    placeholder="Date for order"*/}
                                    {/*/>*/}

                                    <div>
                                        <ReactDatePicker
                                            className="form-control"
                                            selected={date ? new Date(date) : getFirstAvailableDate()}
                                            onChange={date => setDate(date!.toISOString().split('T')[0])}
                                            filterDate={date => isDateAvailable(date)}
                                            minDate={getMinDate()}
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="Date for order"
                                        />
                                    </div>

                                </div>
                            </div>

                            <div className="col-md-2 mt-4 ps-md-3">
                                <button type="submit"
                                        className="btn btn-lg btn-primary text-uppercase fw-bold">Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isSelectionComplete() && recommendations && recommendations.length > 0 && (
                <div>
                    <div className="mb-2 font-w400 fs-16">
                        Your recommendation:

                    </div>
                    <div className="horizontal-scroll">
                        {recommendations.map((recommendation, index) => (
                            <div key={index} className="col-3">
                                {/*<div*/}
                                {/*    onClick={() => redirectToProductDetails(recommendation.menuPosition.meal.id.toString())}>*/}
                                <CarouselItem
                                    key={index}
                                    productName={recommendation.menuPosition.meal.name}
                                    price={recommendation.menuPosition.meal.price}
                                    imageUrl={recommendation.menuPosition.meal.imagePath}
                                    weight={recommendation.menuPosition.meal.weight}
                                    description={recommendation.menuPosition.meal.description}
                                    allergens={recommendation.menuPosition.meal.allergens}
                                    calories={recommendation.menuPosition.meal.calories}
                                    carbs={recommendation.menuPosition.meal.carbs}
                                    protein={recommendation.menuPosition.meal.proteins}
                                    fats={recommendation.menuPosition.meal.fats}
                                    fiber={recommendation.menuPosition.meal.fiber}
                                    isNotEdit={true}
                                    isActionButton={true}
                                    studentName={`${selectedChild!.firstName} ${selectedChild!.lastName}`}
                                    studentId={selectedChild!.id}
                                    date={date}
                                    refreshListAfterAction={featMenuPosition}
                                    numberOfOrders={recommendation.numberOfOrders}
                                    index={recommendation.menuPosition.meal.id}
                                />
                                {/*</div>*/}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!isSelectionComplete() ?
                <p>Please select a child and a date for ordering to view specific offers.</p> :
                (menuPositions?.length === 0 ? <p>No menu positions found.</p> :
                        <div className="row">
                            {/* Rendering menu positions */}
                            {menuPositions?.map((product, index) => (
                                <div key={index} className="col-xl-6 col-12">
                                    {/*<a href={`#/productDetails/${product.id}`}>*/}
                                    <ProductCard
                                        productName={product.meal.name}
                                        price={product.meal.price}
                                        imageUrl={product.meal.imagePath}
                                        weight={product.meal.weight}
                                        description={product.meal.description}
                                        allergens={product.meal.allergens}
                                        calories={product.meal.calories}
                                        carbs={product.meal.carbs}
                                        protein={product.meal.proteins}
                                        fats={product.meal.fats}
                                        fiber={product.meal.fiber}
                                        index={product.id}
                                        ingredients={product.meal.ingredients}
                                        isActionButton={true}
                                        studentName={`${selectedChild!.firstName} ${selectedChild!.lastName}`}
                                        studentId={selectedChild!.id}
                                        date={date}
                                        refreshListAfterAction={featMenuPosition}
                                        ordersExist={true}
                                        canSeeDetails={true}
                                        wasOrderedInTheLast10DaysAnd10DaysInFuture={product.wasOrderedInTheLast10DaysAnd10DaysInFuture}
                                    />
                                </div>
                            ))}
                        </div>
                )
            }


        </div>
    );
}


