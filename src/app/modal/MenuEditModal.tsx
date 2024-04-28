'use client';
import Modal from "./Modal";


import {useEffect, useState} from "react";

import Select, {MultiValue} from 'react-select';
import {
    addMenuPosition,
    deleteMenuPosition,
    getMealsByCateringId,
    getMenuByMenuId,
    updateMenu,
    updateMenuPosition
} from "@/app/services/cateringService";
import {getSchool} from "@/app/services/allService";
import useMenuEditModal from "@/app/hooks/useMenuEditModal";
import toast from "react-hot-toast";
import {validateCount, validateEndDate, validateName, validateStartDate} from "@/app/validation/menuModalValidators";

type OptionType = { value: string; label: string; positionId: string };

interface School {
    id: number;
    name: string;
}

interface MealPosition {
    meal: {
        id: number;
        name: string;
    };
    maxNumberOfMeals: number;
    id: string;
}

interface MenuData {
    name: string;
    startDate: string;
    endDate: string;
    schools: School[];
    menuPosition: MealPosition[];
}

type ValidationErrors = {
    menuName?: string;
    startDate?: string;
    endDate?: string;
    [key: string]: string | undefined; // For dynamic keys like `count_${position.value}`
};


const MenuEditModal = () => {

    const useMenuChange = useMenuEditModal();
    const [isLoading, setIsLoading] = useState(false);
    const [mealOptions, setMealOptions] = useState<OptionType[]>([]);
    const [schoolOptions, setSchoolOptions] = useState<OptionType[]>([]);
    const [menuPositions, setMenuPositions] = useState<OptionType[]>([]); // State to hold menu positions
    const [menuName, setMenuName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [selectedSchools, setSelectedSchools] = useState<number[]>([]);
    const [maxNumberOfMeals, setMaxNumberOfMeals] = useState<{ [key: string]: number }>({});
    const [menuData, setMenuData] = useState<MenuData | null>(null);
    const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
    const [origMenuPositions, setOrigMenuPositions] = useState<OptionType[]>([]); // State to hold menu positions

    function convertDateToISOFormat(dateString: string) {
        const parts = dateString.split('-');
        if (parts.length === 3) {
            return `${parts[2]}-${parts[1]}-${parts[0]}`;
        } else {
            throw new Error('Invalid date format');
        }
    }

    useEffect(() => {
        const fetchMenu = async () => {
            const cateringId = localStorage.getItem("id");
            const token = localStorage.getItem("token");
            const menuId = localStorage.getItem("menuId"); // Get the menuId from somewhere

            if (cateringId && token && menuId) {
                try {
                    const menuDetails: MenuData = await getMenuByMenuId(cateringId, token, menuId);
                    setMenuData(menuDetails); // Save the fetched menu data

                    setMenuName(menuDetails.name);
                    const startDate = convertDateToISOFormat(menuDetails.startDate);
                    const endDate = convertDateToISOFormat(menuDetails.endDate);
                    setStartDate(startDate);
                    setEndDate(endDate);
                    setSelectedSchools(menuDetails.schools.map(school => school.id));

                    const fetchedPositions = menuDetails.menuPosition.map(position => ({
                        value: position.meal.id.toString(),
                        label: position.meal.name,
                        positionId: position.id,
                    }));
                    setMenuPositions(fetchedPositions);
                    setOrigMenuPositions(fetchedPositions);

                    const fetchedMaxMeals: { [key: string]: number } = {};
                    menuDetails.menuPosition.forEach((position: MealPosition) => {
                        fetchedMaxMeals[position.meal.id.toString()] = position.maxNumberOfMeals;
                    });
                    setMaxNumberOfMeals(fetchedMaxMeals);
                } catch (error) {
                    console.error("Error fetching menu: ", error);
                }
            }
        };
        const fetchMeals = async () => {
            setIsLoading(true);
            try {
                const cateringId = localStorage.getItem("id")
                const token = localStorage.getItem("token");

                if (cateringId && token) {
                    const meals = await getMealsByCateringId(cateringId, token);

                    const options = meals.map((meal: any) => ({
                        value: meal.id.toString(),
                        label: meal.name
                    }));

                    setMealOptions(options);
                }

            } catch (error) {
                console.error("Error fetching meals: ", error);
            } finally {
                setIsLoading(false);
            }
        };

        const fetchSchool = async () => {
            setIsLoading(true);
            try {
                const cateringId = localStorage.getItem("id") // Replace with actual cateringId
                const token = localStorage.getItem("token");

                if (cateringId && token) {
                    const schools = await getSchool(token);

                    const options = schools.map((school: any) => ({
                        value: school.id.toString(),
                        label: school.name
                    }));

                    setSchoolOptions(options);
                }

            } catch (error) {
                console.error("Error fetching meals: ", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (useMenuChange.isOpen) {
            fetchMenu();
            fetchMeals();
            fetchSchool();
        }
    }, [useMenuChange.isOpen]);

    const delMenuPosition = async (menuPositions: string) => {
        setIsLoading(true);
        try {
            const cateringId = localStorage.getItem("id")
            const token = localStorage.getItem("token");
            const menuId = localStorage.getItem("menuId"); // Get the menuId from somewhere

            if (cateringId && token && menuId) {
                const meals = await deleteMenuPosition(cateringId, token, menuId, menuPositions);

            }

        } catch (error) {
            console.error("Error fetching meals: ", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSchoolSelect = (selectedOptions: MultiValue<OptionType>) => {
        setSelectedSchools(selectedOptions.map(option => parseInt(option.value)));
    };

    const selectAllSchools = () => {
        setSelectedSchools(schoolOptions.map(option => parseInt(option.value)));
    };

    const handleProductSelect = (option: OptionType) => {
        setMenuPositions(prevPositions => {
            const isExisting = prevPositions.some(position => position.value === option.value);
            if (!isExisting) {
                setMaxNumberOfMeals(prevMaxMeals => ({
                    ...prevMaxMeals,
                    [option.value]: 1
                }));

                return [...prevPositions, option];
            }
            return prevPositions;
        });
    };


    const handleRemovePosition = (positionToRemove: OptionType) => {
        setMenuPositions(prevPositions =>
            prevPositions.filter(position => position.value !== positionToRemove.value)
        );
    };

    const handleMenuNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newName = e.target.value;
        setMenuName(newName);
        setValidationErrors({...validationErrors, menuName: validateName(newName)});
    };

    const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newStartDate = e.target.value;
        setStartDate(newStartDate);
        setValidationErrors({...validationErrors, startDate: validateStartDate(newStartDate, endDate)});
    };

    const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newEndDate = e.target.value;
        setEndDate(newEndDate);
        setValidationErrors({...validationErrors, endDate: validateEndDate(newEndDate, startDate)});
    };
    const handleMaxMealsChange = (position: OptionType, value: number) => {
        setMaxNumberOfMeals(prev => ({...prev, [position.value]: value}));
        setValidationErrors({...validationErrors, [`count_${position.value}`]: validateCount(value.toString())});
    };

    const validateForm = () => {
        const errors = {
            menuName: validateName(menuName),
            startDate: validateStartDate(startDate, endDate),
            endDate: validateEndDate(endDate, startDate),
            ...Object.keys(maxNumberOfMeals).reduce((acc, key) => ({
                ...acc,
                [`count_${key}`]: validateCount(maxNumberOfMeals[key].toString())
            }), {})
        };

        setValidationErrors(errors);
        return Object.values(errors).every(error => error === "");
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            console.error("Validation failed");
            return;
        }
        if (menuPositions.length === 0) {
            toast.error("Cannot create a menu without menu positions");
            return;
        }

        setIsLoading(true);

        const cateringId = localStorage.getItem("id");
        const token = localStorage.getItem("token");
        const menuId = localStorage.getItem("menuId");

        if (!cateringId || !token || !startDate || !endDate || !menuName) {
            toast.error("Required fields are missing");
            setIsLoading(false);
            return;
        }

        const menuData = {
            name: menuName,
            startDate: startDate,
            endDate: endDate,
            schoolIds: selectedSchools
        };

        console.log(menuData);
        try {
            if (menuId && token && cateringId) {
                const updatedMenu = await updateMenu(cateringId, token, menuId, menuData);

                await deleteAllMenuPositions();
                for (const position of menuPositions) {
                    const quantity = maxNumberOfMeals[position.value];
                    if (!quantity) {
                        continue;
                    }
                    const menuPositionData = {
                        maxNumberOfMeals: quantity,
                        mealId: parseInt(position.value)
                    };

                    await addMenuPosition(cateringId, token, updatedMenu.id.toString(), menuPositionData);
                }
            }
            window.location.reload();
            useMenuChange.onClose(); // Close the modal on successful operation
        } catch (error) {
            console.error('Error during menu creation:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteAllMenuPositions = async () => {
        setIsLoading(true);
        const deletePromises = [];
        try {
            const cateringId = localStorage.getItem("id");
            const token = localStorage.getItem("token");
            const menuId = localStorage.getItem("menuId");

            if (cateringId && token && menuId) {

                for (const position of origMenuPositions) {
                    deletePromises.push(deleteMenuPosition(cateringId, token, menuId, position.positionId));
                }
                await Promise.all(deletePromises);
            }
        } catch (error) {
            console.error("Error deleting menu positions: ", error);
        } finally {
            setIsLoading(false);
        }
    };

    const bodyContent = (
        <div className="container">
            <div className="row mb-3">
                <div className="col-12 mb-3">
                    <label htmlFor="menuName" className="form-label">Menu Name</label>
                    <input
                        type="text"
                        id="menuName"
                        className={`form-control ${validationErrors.menuName ? 'is-invalid' : ''}`}
                        placeholder="Harvest Delights Menu"
                        value={menuName}
                        onChange={handleMenuNameChange}
                    />
                    {validationErrors.menuName && <div className="invalid-feedback">{validationErrors.menuName}</div>}
                </div>

                <div className="col-6">
                    <label htmlFor="startDate" className="form-label">Set the start date:</label>
                    <input
                        type="date"
                        id="startDate"
                        className={`form-control ${validationErrors.startDate ? 'is-invalid' : ''}`}
                        value={startDate}
                        onChange={handleStartDateChange}
                    />
                    {validationErrors.startDate && <div className="invalid-feedback">{validationErrors.startDate}</div>}

                </div>
                <div className="col-6">
                    <label htmlFor="endDate" className="form-label">Set the end date:</label>
                    <input
                        type="date"
                        id="endDate"
                        className={`form-control ${validationErrors.endDate ? 'is-invalid' : ''}`}
                        value={endDate}
                        onChange={handleEndDateChange}
                    />
                    {validationErrors.endDate && <div className="invalid-feedback">{validationErrors.endDate}</div>}

                </div>
            </div>
            <div className="row mb-3">
                <div className="col mb-3">
                    <div className="row">
                        <div className="col-10">
                            <label htmlFor="schoolSelection" className="form-label">Choose school:</label>
                            <Select
                                id="schoolSelection"
                                options={schoolOptions}
                                isMulti
                                onChange={handleSchoolSelect}
                                value={schoolOptions.filter(option => selectedSchools.includes(parseInt(option.value)))}
                            />
                        </div>
                        <div className="col-2 mt-4">
                            <button className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center"
                                    onClick={selectAllSchools}>
                                <i className="fi fi-ss-check-double me-2"></i> Select All School
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <label htmlFor="productSelection" className="form-label">Choose products for the menu:</label>
                    <Select
                        id="productSelection"
                        options={mealOptions}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        onChange={e => handleProductSelect(e as OptionType)}
                        value={null}
                    />
                </div>
            </div>
            <div className="card">
                <div className="card-body">
                    <table className="table">
                        <thead>
                        <tr>
                            <th scope="col">Menu position</th>
                            <th scope="col">Count</th>
                            <th scope="col">Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {menuPositions.map((position, index) => (
                            <tr key={index}>
                                <td>{position.label}</td>
                                <td>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={maxNumberOfMeals[position.value] || ''}
                                        onChange={(e) => handleMaxMealsChange(position, parseInt(e.target.value))}
                                    />
                                </td>
                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleRemovePosition(position)}
                                    >
                                        <i className="fi fi-rr-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );


    return (
        <Modal
            disabled={isLoading}
            isOpen={useMenuChange.isOpen}
            title="Create New Menu"
            actionLabel="Submit"
            onClose={useMenuChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    )
}

export default MenuEditModal;
