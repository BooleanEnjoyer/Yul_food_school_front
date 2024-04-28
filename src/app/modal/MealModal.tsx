'use client';
import Modal from "./Modal";


import {useEffect, useRef, useState} from "react";

import Select, {ActionMeta, MultiValue} from 'react-select';
import useMealModal from "@/app/hooks/useMealModal";
import {addMeal} from "@/app/services/cateringService";
import {getAllergens, getIngredients} from "@/app/services/allService";
import {
    validateAllergens,
    validateCalories, validateCarbohydrates,
    validateDescription, validateFats, validateFiber, validateImageFile, validateIngredients,
    validatePrice, validateProtein,
    validateTitle,
    validateWeight
} from "@/app/validation/mealModalValidators";
import toast from "react-hot-toast";

type OptionType = { value: string; label: string; };

interface Allergen {
    id: number;
    name: string;
}

interface Ingredients {
    id: number;
    name: string;
}


const MealModal = () => {

    const useMealChange = useMealModal();
    const [isLoading, setIsLoading] = useState(false);

    // Additional state hooks for ProductData
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [weight, setWeight] = useState('');
    const [description, setDescription] = useState('');
    const [ingredients, setIngredients] = useState<OptionType[]>([]);
    const [allergens, setAllergens] = useState<OptionType[]>([]);
    const [calories, setCalories] = useState('');
    const [carbohydrates, setCarbohydrates] = useState('');
    const [fats, setFats] = useState('');
    const [protein, setProtein] = useState('');
    const [fiber, setFiber] = useState('');

    const [allAllergens, setAllAllergens] = useState<Allergen[]>([]);
    const [allIngredients, setAllIngredients] = useState<Allergen[]>([]);

    // State hooks for error messages
    const [titleError, setTitleError] = useState<string>();
    const [priceError, setPriceError] = useState<string>();
    const [weightError, setWeightError] = useState<string>();
    const [descriptionError, setDescriptionError] = useState<string>();
    const [caloriesError, setCaloriesError] = useState<string>();
    const [carbohydratesError, setCarbohydratesError] = useState<string>();
    const [fatsError, setFatsError] = useState<string>();
    const [proteinError, setProteinError] = useState<string>();
    const [fiberError, setFiberError] = useState<string>();
    const [ingredientsError, setIngredientsError] = useState<string>();
    const [allergensError, setAllergensError] = useState<string>();
    const [imageFileError, setImageFileError] = useState<string>();


    const allergenOptions = allAllergens.map(allergen => ({
        value: allergen.id.toString(), // assuming you want to use the id as the value
        label: allergen.name
    }));

    const ingredientsOptions = allIngredients.map(ingredients => ({
        value: ingredients.id.toString(), // assuming you want to use the id as the value
        label: ingredients.name
    }));

    useEffect(() => {
        const fetchAllergens = async () => {
            const token = localStorage.getItem('token');
            try {
                const allergensData = await getAllergens(token!);
                setAllAllergens(allergensData);
            } catch (error) {
                console.error('Error fetching allergens:', error);
            }
        };

        const fetchIngredients = async () => {
            const token = localStorage.getItem('token');
            try {
                const ingredientsData = await getIngredients(token!);
                setAllIngredients(ingredientsData);
            } catch (error) {
                console.error('Error fetching allergens:', error);
            }
        };

        fetchAllergens();
        fetchIngredients();
    }, []);

    // Event handlers for each input
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        setTitleError(validateTitle(e.target.value));
    };
    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPrice(e.target.value);
        setPriceError(validatePrice(e.target.value));
    }
    const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setWeight(e.target.value);
        setWeightError(validateWeight(e.target.value))
    }

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setDescription(e.target.value);
        setDescriptionError(validateDescription(e.target.value))
    }

    const handleIngredientsChange = (
        newValue: MultiValue<OptionType>,
        actionMeta: ActionMeta<OptionType>
    ) => {
        setIngredients([...newValue]);
        setIngredientsError(validateIngredients(ingredients))
    };

    const handleAllergensChange = (
        newValue: MultiValue<OptionType>,
        actionMeta: ActionMeta<OptionType>
    ) => {
        setAllergens([...newValue]);
        setAllergensError(validateAllergens(allergens))
    };

    const handleCaloriesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCalories(e.target.value);
        setCaloriesError(validateCalories(e.target.value));
    }
    const handleCarbohydratesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCarbohydrates(e.target.value);
        setCarbohydratesError(validateCarbohydrates(e.target.value));
    }
    const handleFatsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFats(e.target.value);
        setFatsError(validateFats(e.target.value));
    }
    const handleProteinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProtein(e.target.value);
        setProteinError(validateProtein(e.target.value));
    }
    const handleFiberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFiber(e.target.value);
        setFiberError(validateFiber(e.target.value))
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setImageFile(e.target.files[0]);
            setImageFileError(validateImageFile(e.target.files[0]))
        }
    };

    const resetErrors = () => {
        setTitleError(undefined);
        setPriceError(undefined);
        setWeightError(undefined);
        setDescriptionError(undefined);
        setCaloriesError(undefined);
        setCarbohydratesError(undefined);
        setFatsError(undefined);
        setProteinError(undefined);
        setFiberError(undefined);
        setIngredientsError(undefined);
        setAllergensError(undefined);
        setImageFileError(undefined);
    };

    const isValid = () => {
        resetErrors();
        const titleErrorMess = validateTitle(title)
        setTitleError(titleErrorMess);
        setPriceError(validatePrice(price));
        setWeightError(validateWeight(weight));
        setDescriptionError(validateDescription(description));
        setCaloriesError(validateCalories(calories));
        setCarbohydratesError(validateCarbohydrates(carbohydrates));
        setFatsError(validateFats(fats));
        setProteinError(validateProtein(protein));
        setFiberError(validateFiber(fiber));
        setIngredientsError(validateIngredients(ingredients));
        setAllergensError(validateAllergens(allergens));
        setImageFileError(validateImageFile(imageFile));


        return !(
            titleErrorMess || priceError || weightError || descriptionError ||
            caloriesError || carbohydratesError || fatsError || proteinError ||
            fiberError || ingredientsError || allergensError || imageFileError
        );
    }

    const handleSubmit = async () => {
        resetErrors();
        const errorResults = {
            titleError: validateTitle(title),
            priceError: validatePrice(price),
            weightError: validateWeight(weight),
            descriptionError: validateDescription(description),
            caloriesError: validateCalories(calories),
            carbohydratesError: validateCarbohydrates(carbohydrates),
            fatsError: validateFats(fats),
            proteinError: validateProtein(protein),
            fiberError: validateFiber(fiber),
            ingredientsError: validateIngredients(ingredients),
            allergensError: validateAllergens(allergens),
            imageFileError: validateImageFile(imageFile)
        };


        const isFormValid = !Object.values(errorResults).some(error => error);

        setTitleError(validateTitle(title));
        setPriceError(validatePrice(price));
        setWeightError(validateWeight(weight));
        setDescriptionError(validateDescription(description));
        setCaloriesError(validateCalories(calories));
        setCarbohydratesError(validateCarbohydrates(carbohydrates));
        setFatsError(validateFats(fats));
        setProteinError(validateProtein(protein));
        setFiberError(validateFiber(fiber));
        setIngredientsError(validateIngredients(ingredients));
        setAllergensError(validateAllergens(allergens));
        setImageFileError(validateImageFile(imageFile));

        if (!isFormValid) {
            console.log("Form is not valid");
            return;
        }

        setIsLoading(true);

        const mealData = {
            name: title,
            description,
            imagePath: "",
            price: parseFloat(price),
            weight: parseFloat(weight),
            calories: parseFloat(calories),
            carbs: parseFloat(carbohydrates),
            proteins: parseFloat(protein),
            fats: parseFloat(fats),
            fiber: parseFloat(fiber),
            ingredientIds: ingredients.map(ing => parseInt(ing.value)),
            allergenIds: allergens.map(alg => parseInt(alg.value))
        };

        try {
            const id = localStorage.getItem('id');
            const token = localStorage.getItem('token');
            console.log(mealData);
            console.log(titleError, priceError, weightError, descriptionError, caloriesError, carbohydratesError, fatsError, proteinError, fiberError, ingredientsError, allergensError, imageFileError);

            if (id && token) {
                const response = await addMeal(id, token, mealData, imageFile);
                console.log(response);
                toast.success(`Meal ${mealData.name} is add`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useMealChange.onClose()
        } catch (error) {
            toast.error(`Error ${error}`)
            console.error(error);
        } finally {
            console.log(titleError, priceError, weightError, descriptionError, caloriesError, carbohydratesError, fatsError, proteinError, fiberError, ingredientsError, allergensError, imageFileError);

            setIsLoading(false);
        }
    };

    const imageUrl = imageFile ? URL.createObjectURL(imageFile) : "https://s3.foodhub.duckdns.org/foodhub/clip-add-image.png";

    const bodyContent = (
        <>
            <div className="card">
                <div className="card-body">
                    <div className="basic-form">
                        <form className="needs-validation novalidate">
                            <div className="row">
                                <div className="col-12 col-lg-6 mb-3">
                                    <img src={imageUrl}
                                         alt={"Product"}
                                         className="productImage" width={"100%"}/>
                                    <div className="text-center mt-3">
                                        <input
                                            className={`form-control ${imageFileError ? 'is-invalid' : ''}`}
                                            type="file"
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {imageFileError && <div className="invalid-feedback">{imageFileError}</div>}
                                </div>
                                <div className="col-12 col-lg-6 mb-3">
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        className={`form-control ${titleError ? 'is-invalid' : ''}`}
                                        value={title}
                                        onChange={handleTitleChange}
                                    />
                                    {titleError && <div className="invalid-feedback">{titleError}</div>}

                                    <div className="row mt-3">
                                        <div className="col-12 col-lg-6 mb-3">
                                            <label className="form-label">Price</label>
                                            <input type="text"
                                                   className={`form-control ${priceError ? 'is-invalid' : ''}`}
                                                   value={price}
                                                   onChange={handlePriceChange}/>
                                            {priceError && <div className="invalid-feedback">{priceError}</div>}
                                        </div>
                                        <div className="col-12 col-lg-6 mb-3">
                                            <label className="form-label">Weight</label>
                                            <input type="tel"
                                                   className={`form-control ${weightError ? 'is-invalid' : ''}`}
                                                   value={weight}
                                                   onChange={handleWeightChange}/>
                                            {weightError && <div className="invalid-feedback">{weightError}</div>}
                                        </div>
                                    </div>
                                    <label className="form-label">Description</label>
                                    <textarea className={`form-control ${descriptionError ? 'is-invalid' : ''}`}
                                              rows={9} value={description}
                                              onChange={handleDescriptionChange}></textarea>
                                    {descriptionError && <div className="invalid-feedback">{descriptionError}</div>}
                                </div>
                                <div className="col-12 mb-3">
                                    <label className="form-label">Ingredients</label>
                                    <Select
                                        options={ingredientsOptions}
                                        closeMenuOnSelect={false}
                                        isMulti
                                        onChange={handleIngredientsChange}
                                        value={ingredients}
                                        classNamePrefix={ingredientsError ? 'is-invalid' : ''}
                                    />
                                    {ingredientsError && <div className="invalid-feedback">{ingredientsError}</div>}
                                </div>
                                <div className="col-12 mb-3">
                                    <label className="form-label">Allergens</label>
                                    <Select
                                        options={allergenOptions}
                                        closeMenuOnSelect={false}
                                        isMulti
                                        onChange={handleAllergensChange}
                                        value={allergens}
                                        classNamePrefix={allergensError ? 'is-invalid' : ''}
                                    />
                                    {allergensError && <div className="invalid-feedback">{allergensError}</div>}
                                </div>
                                <div className="col-12 mb-3">
                                    <div>
                                        <div className="mb-2">Nutritional Values</div>
                                        <div className="row ms-3">
                                            <div className="mb-3 col-md-12">
                                                <label className="form-label">Calories</label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${caloriesError ? 'is-invalid' : ''}`}
                                                    value={calories}
                                                    onChange={handleCaloriesChange}
                                                />
                                                {caloriesError &&
                                                    <div className="invalid-feedback">{caloriesError}</div>}
                                            </div>
                                            <div className="mb-3 col-6">
                                                <label className="form-label">Carbohydrates (g)</label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${carbohydratesError ? 'is-invalid' : ''}`}
                                                    value={carbohydrates}
                                                    onChange={handleCarbohydratesChange}
                                                />
                                                {carbohydratesError &&
                                                    <div className="invalid-feedback">{carbohydratesError}</div>}
                                            </div>
                                            <div className="mb-3 col-6">
                                                <label className="form-label">Fats (g)</label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${fatsError ? 'is-invalid' : ''}`}
                                                    value={fats}
                                                    onChange={handleFatsChange}
                                                />
                                                {fatsError && <div className="invalid-feedback">{fatsError}</div>}
                                            </div>
                                            <div className="mb-3 col-6">
                                                <label className="form-label">Protein (g)</label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${proteinError ? 'is-invalid' : ''}`}
                                                    value={protein}
                                                    onChange={handleProteinChange}
                                                />
                                                {proteinError && <div className="invalid-feedback">{proteinError}</div>}
                                            </div>
                                            <div className="mb-3 col-6">
                                                <label className="form-label">Fiber (g)</label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${fiberError ? 'is-invalid' : ''}`}
                                                    value={fiber}
                                                    onChange={handleFiberChange}
                                                />
                                                {fiberError && <div className="invalid-feedback">{fiberError}</div>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )


    return (
        <Modal
            disabled={isLoading}
            isOpen={useMealChange.isOpen}
            title="Create New Product"
            actionLabel="Submit"
            onClose={useMealChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    )
}

export default MealModal;
