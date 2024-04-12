'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useSchoolModal from "@/app/hooks/useSchoolModal";
import { addSchool } from "@/app/services/adminService";
import toast from "react-hot-toast";
import { validateEmail, validatePhoneNumber } from "../validation/studentModalValidation";
import { validateAddress, validateName, validatePassword, validateTaxpayerId } from "../validation/cateringModalValidation";
import { validateImageFile } from "../validation/mealModalValidators";

type School = {
    taxpayerId: string;
    name: string;
    email: string;
    address: string;
    phoneNumber: string;
};


const SchoolModal = () => {

    const useSchoolChange = useSchoolModal();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');
    const [taxpayerId, setTaxpayerId] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [img, setImg] = useState('');


    // State hooks for error messages
    const [nameError, setNameError] = useState<string>();
    const [taxpayerIdError, setTaxpayerIdError] = useState<string>();
    const [emailError, setEmailError] = useState<string>();
    const [addressError, setAddressError] = useState<string>();
    const [phoneNumberError, setPhoneNumberError] = useState<string>();

    // Event handlers for each input
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
        setNameError(validateName(e.target.value));
    };
    
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        setEmailError(validateEmail(e.target.value));
    };

    const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPhoneNumber(e.target.value);
        setPhoneNumberError(validatePhoneNumber(e.target.value));
    };

    const handleTaxpayerIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTaxpayerId(e.target.value);
        setTaxpayerIdError(validateTaxpayerId(e.target.value));
    };

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAddress(e.target.value);
        setAddressError(validateAddress(e.target.value));
    };



    const resetErrors = () => {
        setNameError(undefined);
        setEmailError(undefined);
        setPhoneNumberError(undefined);
        setTaxpayerIdError(undefined);
        setAddressError(undefined);
    };

    const isValid = () => {
        resetErrors();
        const nameErrorMess = validateName(name)
       setNameError(nameErrorMess);
        setEmailError(validateEmail(email));
        setPhoneNumberError(validatePhoneNumber(phoneNumber));
        setTaxpayerIdError(validateTaxpayerId(taxpayerId));
        setAddressError(validateAddress(address));


        return !(
            nameErrorMess || emailError
            || phoneNumberError || taxpayerIdError || addressError
        );
    }

    const handleSubmit = async () => {
        resetErrors();
        const errorResults = {
            nameError: validateName(name),
            emailError: validateEmail(email),
            phoneNumberError: validatePhoneNumber(phoneNumber),
            taxpayerIdError: validateTaxpayerId(taxpayerId),
            addressError: validateAddress(address),
        };


        const isFormValid = !Object.values(errorResults).some(error => error);
        setNameError(validateName(name));
        setEmailError(validateEmail(email));
        setPhoneNumberError(validatePhoneNumber(phoneNumber));
        setTaxpayerIdError(validateTaxpayerId(taxpayerId));
        setAddressError(validateAddress(address));
        if (!isFormValid) {
            console.log("Form is not valid");
            return;
        }

        setIsLoading(true);

        const schoolData = {
                name: name,
                email: email,
                address: address,
                phoneNumber: phoneNumber,
                taxpayerId: taxpayerId,
        };

        try {
            const token = localStorage.getItem('token');
            console.log(schoolData);
            if (token) {
                const response = await addSchool(token, schoolData);
                console.log(response);
                toast.success(`School ${schoolData.name} is added to base`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useSchoolChange.onClose()
        } catch (error) {
            toast.error(`Error ${error}`)
            console.error(error);
        } finally {
            console.log(nameError, emailError, phoneNumberError, taxpayerIdError, addressError);
            setIsLoading(false);
        }
    };

    const bodyContent = (
        <><div className="card">
            <div className="card-body">
                <div className="basic-form">
                    <form className="needs-validation novalidate">
                        <div className="row">
                            <div className="col-12 col-lg-6 mb-3">
                            <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    className={`form-control ${nameError ? "is-invalid" : ""}`}
                                    value={name}
                                    onChange={handleNameChange}
                                />
                                {nameError && (
                                    <div className="invalid-feedback">{nameError}</div>
                                )}

                            </div>
                            <div className="col-12 col-lg-6 mb-3">
                                
                                        <label className="form-label">NIP</label>
                                        <input
                                            type="text"
                                            className={`form-control ${taxpayerIdError ? "is-invalid" : ""
                                                }`}
                                            value={taxpayerId}
                                            onChange={handleTaxpayerIdChange}
                                        />
                                        {taxpayerIdError && (
                                            <div className="invalid-feedback">{taxpayerIdError}</div>
                                        )}
                            </div>
                        </div>
                        <div className="row col-12">
                            <div className="col-12 col-lg-6 mb-3">
                                    <div className="col-12 mb-3">
                                        <label className="form-label">Phone number</label>
                                        <input
                                            type="tel"
                                            className={`form-control ${phoneNumberError ? "is-invalid" : ""
                                                }`}
                                            value={phoneNumber}
                                            onChange={handlePhoneNumberChange}
                                        />
                                        {phoneNumberError && (
                                            <div className="invalid-feedback">
                                                {phoneNumberError}
                                            </div>
                                        )}
                                    </div>
                                <label className="form-label">Email</label>
                                <input
                                    type="text"
                                    className={`form-control ${emailError ? "is-invalid" : ""}`}
                                    value={email}
                                    onChange={handleEmailChange}
                                />
                                {emailError && (
                                    <div className="invalid-feedback">{emailError}</div>
                                )}
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 mb-3">
                                <label className="form-label">Address</label>
                                <input
                                    type="text"
                                    className={`form-control ${addressError ? "is-invalid" : ""
                                        }`}
                                    value={address}
                                    onChange={handleAddressChange}
                                />
                                {addressError && (
                                    <div className="invalid-feedback">{addressError}</div>
                                )}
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
            isOpen={useSchoolChange.isOpen}
            title="Add new school"
            actionLabel="Submit"
            onClose={useSchoolChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    )
}

export default SchoolModal;
