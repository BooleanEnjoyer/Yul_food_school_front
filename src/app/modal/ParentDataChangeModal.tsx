'use client';

import Modal from "./Modal";
import useParentDataChangeModal from "../hooks/useParentDataChangeModal";
import { FormEvent, useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { User } from "next-auth";
import email from "next-auth/providers/email";
import router from "next/router";
import { getParentProfile, updateParent } from "@/app/services/parentService";

interface Parent {
    id: number,
    enabled: boolean,
    phoneNumber: string,
    firstName: string,
    lastName: string,
    user: {
        id: number,
        email: string,
        firstName: string,
        lastName: string,
        role: string
    },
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

const ParentDataChangeModel = () => {
    const useParentDataChange = useParentDataChangeModal();
    const [isLoading, setIsLoading] = useState(false);
    const [parentUpdateData, setParentUpdateData] = useState<Parent | null>(null);
    
    // Additional state hooks for StudentCreateData

    const [firstName, setParentFirstName] = useState('');
    const [lastName, setParentLastName] = useState('');
    const [email, setParentEmail] = useState('');
    const [phoneNumber, setParentPhoneNumber] = useState('');

    // Event handlers for each input
    const handleParentFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => setParentFirstName(e.target.value);
    const handleParentLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => setParentLastName(e.target.value);
    const handleParentEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => setParentEmail(e.target.value);
    const handleParentPhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => setParentPhoneNumber(e.target.value);

    const getAll = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        if (id && token) {
            try {
                console.log(id);
                console.log(token);
                const data = await getParentProfile(id, token);
                setParentUpdateData(data)
                setParentFirstName(data.firstName);
                setParentLastName(data.lastName);
                setParentEmail(data.user.email);
                setParentPhoneNumber(data.phoneNumber);
            } catch (error) {
                console.error("Error fetching student data:", error);
            }
        } else {
            console.error("id or token is not valid");
        }
    };

    useEffect(() => {

        // Wywołaj getAll() tylko wtedy, gdy modal jest otwarty
        if (useParentDataChange.isOpen) {
            getAll();
        }
    }, [useParentDataChange.isOpen]); // Dodaj zależność od stanu otwarcia modalu


    const handleSubmit = async () => {
       // Set loading state

        // Collect data in the required format
        const parentData = {
            firstName,
            lastName,
            email,
            phoneNumber,
        };
console.log(parentData);
        try {
            const id = localStorage.getItem('id');
            const token = localStorage.getItem('token');
            if (id && token) {
                const responseParent = await updateParent(id, token, parentData);
                console.log('Parent updated:', responseParent);
                // Reload the page
                window.location.reload();
                useParentDataChange.onClose();
            } else {
                throw Error("id or token is not valid")
            }
            // handle closing of modal and other operations post submission
        } catch (error) {
            console.error('Error adding student:', error);
            // Handle error
        } finally {
            setIsLoading(false); // Reset loading state
            useParentDataChange.onClose();
        }
    };
    const bodyContent = (
        <div className="basic-form">
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="mb-3">
                        <label className="form-label">First name</label>
                        <input type="text" className="form-control" value={firstName} onChange={handleParentFirstNameChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Last name</label>
                        <input type="text" className="form-control" value={lastName} onChange={handleParentLastNameChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input type="text" className="form-control" value={phoneNumber} onChange={handleParentPhoneNumberChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="text" className="form-control" value={email} onChange={handleParentEmailChange} />
                    </div>
                </div>
            </form>
        </div>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={useParentDataChange.isOpen}
            title="Parent Data Change"
            actionLabel="Submit"
            onClose={useParentDataChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
        />
    )
}

export default ParentDataChangeModel;
