'use client';
import Modal from "./Modal";


import {useEffect, useRef, useState} from "react";
import useStudentModal from "../hooks/useStudentModal";

import Select from 'react-select';
// import { addStudent as parentAddStudent, getStudent as parentGetStudent, updateParent as parentUpdateParent, updateStudent as parentUpdateStudent } from "@/app/services/parentService";
import {addStudent, getStudent, updateParent, updateStudent} from "@/app/services/schoolService";
import useStudentModalEdit from "@/app/hooks/useStudentModalEdit";
import toast from "react-hot-toast";
import {
    validateDateOfBirth,
    validateEmail,
    validateName,
    validatePersonalIdNumber, validatePhoneNumber
} from "@/app/validation/studentModalValidation";
import {getChild, updateChild} from "@/app/services/parentService";


interface ChildInfoProps {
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
    parentId: string;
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

const StudentModalEdit: React.FC<ChildInfoProps> = () => {

    const useStudentChanghe = useStudentModalEdit();
    const [isLoading, setIsLoading] = useState(false);
    const [studentUpdateData, setStudentUpdateData] = useState<StudentData | null>(null);

    function convertDateToISOFormat(dateString: string) {
        const parts = dateString.split('-');
        if (parts.length === 3) {
            return `${parts[2]}-${parts[1]}-${parts[0]}`;
        } else {
            throw new Error('Invalid date format');
        }
    }

    let role;
    // Additional state hooks for StudentCreateData
    const [parentId, setParentId] = useState('');
    const [personalIdNumber, setPersonalIdNumber] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [parentFirstName, setParentFirstName] = useState('');
    const [parentLastName, setParentLastName] = useState('');
    const [parentEmail, setParentEmail] = useState('');
    const [parentPhoneNumber, setParentPhoneNumber] = useState('');
    const [allergies, setAllergies] = useState('');
    const [isParent, setIsParent] = useState(false);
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
    const handleAllergiesChange = (e: React.ChangeEvent<HTMLInputElement>) => setAllergies(e.target.value);


    const getAll = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const studentId = localStorage.getItem('studentId');
        role = localStorage.getItem("role");
        console.log(role);
        if (id && token && studentId) {
            try {
                console.log(id);
                console.log(token);
                console.log(studentId);
                let data;
                if (role === "SCHOOL") {
                    data = await getStudent(id, token, studentId);
                    setParentFirstName(data.parentFirstName);
                    setParentLastName(data.parentLastName);
                    setParentEmail(data.parentEmail);
                    setParentPhoneNumber(data.parentPhoneNumber);
                    setParentId(data.parentId);
                } else {
                    setIsParent(true);
                    data = await getChild(id, token, studentId);
                }
                console.log(data);

                setStudentUpdateData(data);
                setPersonalIdNumber(data.personalIdNumber);
                setFirstName(data.firstName);
                setLastName(data.lastName);

                const formattedDateOfBirth = convertDateToISOFormat(data.dateOfBirth);
                setDateOfBirth(formattedDateOfBirth);

                setParentFirstName(data.parentFirstName);
                setParentLastName(data.parentLastName);
                setParentEmail(data.parentEmail);
                setParentPhoneNumber(data.parentPhoneNumber);
                setParentId(data.parentId);
            } catch
                (error) {
                console.error("Error fetching student data:", error);
            } finally {
                if (!id || !token || !studentId) {
                    console.error("id or token is not valid");
                }
            }
        }
    };


    useEffect(() => {
        role = localStorage.getItem('role');
        if (useStudentChanghe.isOpen) {
            getAll();
        }
    }, [useStudentChanghe.isOpen]);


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

        // Collect data in the required format
        const studentData = {
            personalIdNumber,
            firstName,
            lastName,
            dateOfBirth: dateOfBirth
        };

        let childData = {
            firstName,
            lastName,
            dateOfBirth: dateOfBirth
        }

        const parentData = {
            firstName: parentFirstName,
            lastName: parentLastName,
            phoneNumber: parentPhoneNumber
        }

        try {
            const id = localStorage.getItem('id');
            const token = localStorage.getItem('token');
            const studentId = localStorage.getItem('studentId');
            const role = localStorage.getItem('role');
            let responseStudent;
            if (id && token && studentId) {
                if (role === "SCHOOL") {
                    responseStudent = await updateStudent(id, token, studentId, studentData);
                    if (parentId) {
                        const responseParent = await updateParent(id, token, parentId, parentData);
                    }
                } else {
                    responseStudent = await updateChild(id, token, studentId, childData);
                }

                toast.success(`Student ${responseStudent.firstName} ${responseStudent.lastName} edit`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
                useStudentChanghe.onClose();
            } else {
                toast.error('id or token is not valid')
            }
        } catch (error) {
            toast.error('Error adding student');
        } finally {
            setIsLoading(false);
            useStudentChanghe.onClose();
        }
    };
    const options = [
        {value: 'chocolate', label: 'Chocolate'},
        {value: 'strawberry', label: 'Strawberry'},
        {value: 'vanilla', label: 'Vanilla'}
    ]

    const bodyContent = (
        <div className="basic-form">
            <form>
                <div className="row">
                    <div className="mb-3">
                        <label className="form-label">Personal Id Number</label>
                        <input type="text" className={`form-control ${errors.personalIdNumber ? 'is-invalid' : ''}`}
                               value={personalIdNumber}
                               onChange={handlePersonalIdNumberChange} placeholder="Student Personal Id Number"/>
                        {errors.personalIdNumber &&
                            <div className="invalid-feedback">{errors.personalIdNumber}</div>}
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
                        <input type="text"
                        disabled={isParent}
                               className={`form-control ${errors.parentFirstName ? 'is-invalid' : ''}`}
                               value={parentFirstName}
                               onChange={handleParentFirstNameChange} placeholder="Parent First Name"/>
                        {errors.parentFirstName && <div className="invalid-feedback">{errors.parentFirstName}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent Last Name</label>
                        <input type="text"
                        disabled={isParent}
                               className={`form-control ${errors.parentLastName ? 'is-invalid' : ''}`}
                               value={parentLastName}
                               onChange={handleParentLastNameChange} placeholder="Parent Last Name"/>
                        {errors.parentLastName && <div className="invalid-feedback">{errors.parentLastName}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent Email</label>
                        <input type="text"
                        disabled={isParent}
                               className={`form-control ${errors.parentEmail ? 'is-invalid' : ''}`}
                               value={parentEmail}
                               onChange={handleParentEmailChange} placeholder="Parent Email"/>
                        {errors.parentEmail && <div className="invalid-feedback">{errors.parentEmail}</div>}
                    </div>
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Parent Phone</label>
                        <input type="text"
                        disabled={isParent}
                               className={`form-control ${errors.parentPhoneNumber ? 'is-invalid' : ''}`}
                               value={parentPhoneNumber}
                               onChange={handleParentPhoneNumberChange} placeholder="Parent Phone"/>
                        {errors.parentPhoneNumber &&
                            <div className="invalid-feedback">{errors.parentPhoneNumber}</div>}
                    </div>
                </div>
            </form>
        </div>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={useStudentChanghe.isOpen}
            title="Child edit"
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

export default StudentModalEdit;
