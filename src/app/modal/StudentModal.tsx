'use client';
import Modal from "./Modal";


import {useEffect, useRef, useState} from "react";
import useStudentModal from "../hooks/useStudentModal";

import Select from 'react-select';
import {addStudent, getStudent} from "@/app/services/schoolService";
import toast from "react-hot-toast";
import {
    validateDateOfBirth,
    validateEmail,
    validateName,
    validatePersonalIdNumber, validatePhoneNumber
} from "@/app/validation/studentModalValidation";


interface ChildInfoProps {
    onStudentAdded?: () => Promise<void>;
}

interface StudentData {
    id: number;
    personalIdNumber: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    enabled: boolean;
    allergens?: Array<{
        id: number;
        name: string;
    }>;
    parentFirstName: string;
    parentLastName: string;
    parentEmail: string;
    parentPhoneNumber: string;
}

interface ErrorState {
    personalIdNumber: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    parentFirstName: string;
    parentLastName: string;
    parentEmail: string;
    parentPhoneNumber: string;
}

const StudentModal: React.FC<ChildInfoProps> = ({onStudentAdded}) => {

    const useStudentChanghe = useStudentModal();
    const [isLoading, setIsLoading] = useState(false);
    const [studentUpdateData, setStudentUpdateData] = useState<StudentData | null>(null);

    // Additional state hooks for StudentCreateData
    const [personalIdNumber, setPersonalIdNumber] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [parentFirstName, setParentFirstName] = useState('');
    const [parentLastName, setParentLastName] = useState('');
    const [parentEmail, setParentEmail] = useState('');
    const [parentPhoneNumber, setParentPhoneNumber] = useState('');

    const [errors, setErrors] = useState<ErrorState>({
        personalIdNumber: "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        parentFirstName: "",
        parentLastName: "",
        parentEmail: "",
        parentPhoneNumber: "",
    });

    // Event handlers for each input
    const handlePersonalIdNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPersonalIdNumber(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            personalIdNumber: validatePersonalIdNumber(e.target.value),
        }));
    }
    const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFirstName(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            firstName: validateName(e.target.value),
        }));
    }
    const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLastName(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            lastName: validateName(e.target.value),
        }));
    }
    const handleDateOfBirthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDateOfBirth(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            dateOfBirth: validateDateOfBirth(e.target.value),
        }));
    }
    const handleParentFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setParentFirstName(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            parentFirstName: validateName(e.target.value),
        }));
    }
    const handleParentLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setParentLastName(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            parentLastName: validateName(e.target.value),
        }));
    }
    const handleParentEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setParentEmail(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            parentEmail: validateEmail(e.target.value),
        }));
    }
    const handleParentPhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setParentPhoneNumber(e.target.value);
        setErrors(prevErrors => ({
            ...prevErrors,
            parentPhoneNumber: validatePhoneNumber(e.target.value),
        }));
    }

    const handleSubmit = async () => {

        const newErrors = {
            personalIdNumber: validatePersonalIdNumber(personalIdNumber),
            firstName: validateName(firstName),
            lastName: validateName(lastName),
            dateOfBirth: validateDateOfBirth(dateOfBirth),
            parentFirstName: validateName(parentFirstName),
            parentLastName: validateName(parentLastName),
            parentEmail: validateEmail(parentEmail),
            parentPhoneNumber: validatePhoneNumber(parentPhoneNumber),
        };

        setErrors(newErrors);

        const isFormValid = Object.values(newErrors).every(error => error === "");

        if (!isFormValid) {
            return;
        }

        setIsLoading(true); // Set loading state

        const studentData = {
            personalIdNumber,
            firstName,
            lastName,
            dateOfBirth: dateOfBirth,
            parentFirstName,
            parentLastName,
            parentEmail,
            parentPhoneNumber
        };

        try {
            const id = localStorage.getItem('id'); // Replace with actual key
            const token = localStorage.getItem('token'); // Replace with actual key

            if (id && token) {
                const response = await addStudent(id, token, studentData);
                toast.success(`Student ${response.firstName} ${response.lastName} has been added`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
                useStudentChanghe.onClose();
            } else {
                toast.error('id or token is not valid')
            }
            // handle closing of modal and other operations post submission
        } catch (error) {
            console.error('Error adding student:', error);
            toast.error('Error adding student')
            // Handle error
        } finally {
            setIsLoading(false); // Reset loading state
            useStudentChanghe.onClose();
        }
    };
    const bodyContent = (
        <div className="basic-form">
            <form>
                <div className="row">
                    <div className="mb-3">
                        <label className="form-label">Personal Id Number</label>
                        <input type="text" className={`form-control ${errors.personalIdNumber ? 'is-invalid' : ''}`}
                               value={personalIdNumber}
                               onChange={handlePersonalIdNumberChange} placeholder="Student Personal Id Number"/>
                        {errors.personalIdNumber && <div className="invalid-feedback">{errors.personalIdNumber}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">First Name</label>
                        <input type="text" className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                               value={firstName} onChange={handleFirstNameChange}
                               placeholder="Student First Name"/>
                        {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Last Name</label>
                        <input type="text" className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                               value={lastName} onChange={handleLastNameChange}
                               placeholder="Student Last Name"/>
                        {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                    </div>
                    <div>

                    </div>
                    <div className="mb-3">
                        <label className="form-label">Date of Birth</label>
                        <input
                            type="date"
                            className={`form-control ${errors.dateOfBirth ? 'is-invalid' : ''}`}
                            value={dateOfBirth} onChange={handleDateOfBirthChange}
                            placeholder="Student Date of Birth"
                        />
                        {errors.dateOfBirth && <div className="invalid-feedback">{errors.dateOfBirth}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent First Name</label>
                        <input type="text" className={`form-control ${errors.parentFirstName ? 'is-invalid' : ''}`}
                               value={parentFirstName}
                               onChange={handleParentFirstNameChange} placeholder="Parent First Name"/>
                        {errors.parentFirstName && <div className="invalid-feedback">{errors.parentFirstName}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent Last Name</label>
                        <input type="text" className={`form-control ${errors.parentLastName ? 'is-invalid' : ''}`}
                               value={parentLastName}
                               onChange={handleParentLastNameChange} placeholder="Parent Last Name"/>
                        {errors.parentLastName && <div className="invalid-feedback">{errors.parentLastName}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent Email</label>
                        <input type="text" className={`form-control ${errors.parentEmail ? 'is-invalid' : ''}`}
                               value={parentEmail}
                               onChange={handleParentEmailChange} placeholder="Parent Email"/>
                        {errors.parentEmail && <div className="invalid-feedback">{errors.parentEmail}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent Phone</label>
                        <input type="text" className={`form-control ${errors.parentPhoneNumber ? 'is-invalid' : ''}`}
                               value={parentPhoneNumber}
                               onChange={handleParentPhoneNumberChange} placeholder="Parent Phone"/>
                        {errors.parentPhoneNumber && <div className="invalid-feedback">{errors.parentPhoneNumber}</div>}
                    </div>
                    {/*<div className="mb-3">*/}
                    {/*    <div className="card">*/}
                    {/*        <div className="card-body">*/}
                    {/*            <div className="mb-4">*/}
                    {/*                <h4 className="card-title">Allergies</h4>*/}
                    {/*            </div>*/}

                    {/*            <Select options={options} closeMenuOnSelect={false} isMulti/>*/}
                    {/*        </div>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
            </form>
        </div>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={useStudentChanghe.isOpen}
            title="Child iformation"
            actionLabel="Submit"
            onClose={useStudentChanghe.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="lg"
        />
    )
}

export default StudentModal;
