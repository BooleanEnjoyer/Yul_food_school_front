'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useIngredientEditModal from "@/app/hooks/useIngredientModalEdit";
import toast from "react-hot-toast";
import { validateName} from "../validation/studentModalValidation";
import { getIngredient, updateIngredient } from "../services/adminService";
import { validateDescription } from "../validation/mealModalValidators";

const IngredientEditModal = () => {

    const useIngredientChange = useIngredientEditModal();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const [nameError, setNameError] = useState<string>();
    const [descriptionError, setDescriptionError] = useState<string>();

    const getAll = async () => {
        const ingredientId = localStorage.getItem('ingredientId');
        console.log("ingredientId", ingredientId)
        const token = localStorage.getItem('token');
        if (token && ingredientId) {
            try {
                const data = await getIngredient(token, ingredientId);
                console.log(data)
                setName(data.name);
                setDescription(data.description);
            } catch (error) {
                console.error("Error fetching ingredient data:", error);
            }
        } else {
            console.error("id or token is not valid");
        }
    };

    useEffect(() => {
        if (useIngredientChange.isOpen) {
            getAll();
        }

    }, [useIngredientChange.isOpen]);


    // Event handlers for each input
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
        setNameError(validateName(e.target.value));
    };

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setDescription(e.target.value);
      setDescriptionError(validateDescription(e.target.value))
  }


    const handleSubmit = async () => {
        setIsLoading(true);
        // Perform validation and set error messages
        setNameError(validateName(name));
        setDescriptionError(validateDescription(description));

        const isFormValid = !(
            nameError  || descriptionError
        );

        if (!isFormValid) {
            setIsLoading(false);
            return;
        }

        const ingredientData = {
            name: name,
            description: description,
        };

        try {
            const ingredientId = localStorage.getItem('ingredientId');
            const token = localStorage.getItem('token');
            console.log(ingredientData);
            if (ingredientId && token) {
                const response = await updateIngredient(ingredientId, token, ingredientData);
                console.log(response);
                toast.success(`Ingredient ${ingredientData.name} is edit`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useIngredientChange.onClose()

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
      );
      
    return (
        <Modal
            disabled={isLoading}
            isOpen={useIngredientChange.isOpen}
            title="Edit Ingredient"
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

export default IngredientEditModal;
