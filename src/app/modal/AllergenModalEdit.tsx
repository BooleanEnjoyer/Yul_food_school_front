'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useAllergenEditModal from "@/app/hooks/useAllergenModalEdit";
import toast from "react-hot-toast";
import { validateName} from "../validation/studentModalValidation";
import { getAllergen, updateAllergen } from "../services/adminService";
import { validateDescription } from "../validation/mealModalValidators";

const AllergenEditModal = () => {

    const useAllergenChange = useAllergenEditModal();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');

    const [nameError, setNameError] = useState<string>();

    const getAll = async () => {
        const allergenId = localStorage.getItem('allergenId');
        console.log("allergenId", allergenId)
        const token = localStorage.getItem('token');
        if (token && allergenId) {
            try {
                const data = await getAllergen(token, allergenId);
                console.log(data)
                setName(data.name);
            } catch (error) {
                console.error("Error fetching allergen data:", error);
            }
        } else {
            console.error("id or token is not valid");
        }
    };

    useEffect(() => {
        if (useAllergenChange.isOpen) {
            getAll();
        }

    }, [useAllergenChange.isOpen]);


    // Event handlers for each input
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
        setNameError(validateName(e.target.value));
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        // Perform validation and set error messages
        setNameError(validateName(name));

        const isFormValid = !(
            nameError
        );

        if (!isFormValid) {
            setIsLoading(false);
            return;
        }

        const allergenData = {
            name: name,
        };

        try {
            const allergenId = localStorage.getItem('allergenId');
            const token = localStorage.getItem('token');
            console.log(allergenData);
            if (allergenId && token) {
                const response = await updateAllergen(allergenId, token, allergenData);
                console.log(response);
                toast.success(`Allergen ${allergenData.name} is edit`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useAllergenChange.onClose()

        } catch (error) {
            toast.error(`Error ${error}`)
            console.error(error);
        } finally {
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
                            </div>
                        </form>
                    </div>
                </div >
            </div >
        </>
      );
      
    return (
        <Modal
            disabled={isLoading}
            isOpen={useAllergenChange.isOpen}
            title="Edit Allergen"
            actionLabel="Submit"
            onClose={useAllergenChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="lg"
        />
    )
}

export default AllergenEditModal;
