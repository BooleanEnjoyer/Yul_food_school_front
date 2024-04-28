'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useAllergenModal from "@/app/hooks/useAllergenModal";
import { addAllergen } from "@/app/services/adminService";
import toast from "react-hot-toast";
import { validateName } from "../validation/cateringModalValidation";

type Allergen = {
    name: string;
};


const AllergenModal = () => {

    const useAllergenChange = useAllergenModal();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');


    const [nameError, setNameError] = useState<string>();

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
        setNameError(validateName(e.target.value));
    };


    const resetErrors = () => {
        setNameError(undefined);
    };

    const isValid = () => {
        resetErrors();
        const nameErrorMess = validateName(name)

        return !(
            nameErrorMess
        );
    }

    const handleSubmit = async () => {
        resetErrors();
        const errorResults = {
            nameError: validateName(name),
        };


        const isFormValid = !Object.values(errorResults).some(error => error);
        setNameError(validateName(name));
        if (!isFormValid) {
            console.log("Form is not valid");
            return;
        }

        setIsLoading(true);

        const allergenData = {
            name: name
        };

        try {
            const token = localStorage.getItem('token');
            console.log(allergenData);
            if (token) {
                const response = await addAllergen(token, allergenData);
                console.log(response);
                toast.success(`Allergen ${allergenData.name} is added to base`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useAllergenChange.onClose()
        } catch (error) {
            toast.error(`Error ${error}`)
            console.error(error);
        } finally {
            console.log(nameError);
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
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    className={`form-control ${nameError ? 'is-invalid' : ''}`}
                                    value={name}
                                    onChange={handleNameChange}
                                />
                                {nameError && <div className="invalid-feedback">{nameError}</div>}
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
            isOpen={useAllergenChange.isOpen}
            title="Add New Allergen"
            actionLabel="Submit"
            onClose={useAllergenChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    )
}

export default AllergenModal;
