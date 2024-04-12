'use client';
import Modal from "./Modal";


import { useEffect, useRef, useState } from "react";

import useIngredientModal from "@/app/hooks/useIngredientModal";
import { addIngredient } from "@/app/services/adminService";
import toast from "react-hot-toast";
import { validateName } from "../validation/cateringModalValidation";
import { validateDescription } from "../validation/mealModalValidators";

type Ingredient = {
    name: string;
    description: string;
};


const IngredientModal = () => {

    const useIngredientChange = useIngredientModal();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');


    const [nameError, setNameError] = useState<string>();
    const [descriptionError, setDescriptionError] = useState<string>();

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
        setNameError(validateName(e.target.value));
    };
    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setDescription(e.target.value);
        setDescriptionError(validateDescription(e.target.value))
    }


    const resetErrors = () => {
        setNameError(undefined);
        setDescriptionError(undefined);
    };

    const isValid = () => {
        resetErrors();
        const nameErrorMess = validateName(name)
        const descriptionError = validateDescription(description)

        return !(
            nameErrorMess || descriptionError
        );
    }

    const handleSubmit = async () => {
        resetErrors();
        const errorResults = {
            nameError: validateName(name),
            descriptionError: validateDescription(description),
        };


        const isFormValid = !Object.values(errorResults).some(error => error);
        setNameError(validateName(name));
        setDescriptionError(validateDescription(description));
        if (!isFormValid) {
            console.log("Form is not valid");
            return;
        }

        setIsLoading(true);

        const ingredientData = {
            name: name,
            description: description,
        };

        try {
            const token = localStorage.getItem('token');
            console.log(ingredientData);
            if (token) {
                const response = await addIngredient(token, ingredientData);
                console.log(response);
                toast.success(`Ingredient ${ingredientData.name} is added to base`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useIngredientChange.onClose()
        } catch (error) {
            toast.error(`Error ${error}`)
            console.error(error);
        } finally {
            console.log(nameError, descriptionError);
            setIsLoading(false);
        }
    };

    const bodyContent = (
        <>
            <div className="card">
                <div className="card-body">
                    <div className="basic-form">
                        <form className="needs-validation novalidate">
                            <div className="row">
                                <div className="col-12 col-lg-6 mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className={`form-control ${nameError ? 'is-invalid' : ''}`}
                                        value={name}
                                        onChange={handleNameChange}
                                    />
                                    {nameError && <div className="invalid-feedback">{nameError}</div>}
                                </div>
                                <div className="col-12 col-lg-6 mb-3">
                                    <div className="col-12 mb-4">
                                        <label className="form-label">Description</label>
                                        <textarea className={`form-control ${descriptionError ? 'is-invalid' : ''}`}
                                            rows={9} value={description}
                                            onChange={handleDescriptionChange}></textarea>
                                        {descriptionError && <div className="invalid-feedback">{descriptionError}</div>}
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div >
            </div >
        </>
    )


    return (
        <Modal
            disabled={isLoading}
            isOpen={useIngredientChange.isOpen}
            title="Add New Ingredient"
            actionLabel="Submit"
            onClose={useIngredientChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    )
}

export default IngredientModal;
