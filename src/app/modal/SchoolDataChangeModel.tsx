'use client';

import Modal from "./Modal";
import useSchoolDataChangeModal from "../hooks/useSchoolDataChangeModal";
import { useState } from "react";

interface SchoolDataChangeProps {
    address: string;
    phone: string;
    nip: string;
    name: string;
}


const SchoolDataChangeModel: React.FC<SchoolDataChangeProps> = ({address, phone, nip, name}) => {
    const useSchoolDataChanghe = useSchoolDataChangeModal();
    const [isLoading, setIsLoading] = useState(false);

    // State hooks for each input
    const [addressValue, setAddressValue] = useState(address);
    const [phoneValue, setPhoneValue] = useState(phone);
    const [nipValue, setNipValue] = useState(nip);
    const [nameValue, setNameValue] = useState(name);

    // Event handlers for each input
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => setAddressValue(e.target.value);
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => setPhoneValue(e.target.value);
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => setNameValue(e.target.value);
    const handleNipChange = (e: React.ChangeEvent<HTMLInputElement>) => setNipValue(e.target.value);

    const bodyContent = (
        <div className="basic-form">
            <form>

                <div className="row">
                    <div className="mb-3">
                        <label className="form-label">School name</label>
                        <input type="text" className="form-control" value={nameValue} onChange={handleNameChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" value={addressValue} onChange={handleAddressChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input type="text" className="form-control" value={phoneValue} onChange={handlePhoneChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">NIP</label>
                        <input type="text" className="form-control" value={nipValue} onChange={handleNipChange} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="School logo" className="form-label">School logo</label>
                        <input className="form-control" type="file" id="formFile" />
                    </div>
                </div>
            </form>
        </div>
    )

    return (
        <Modal
            disabled={isLoading}
            isOpen={useSchoolDataChanghe.isOpen}
            title="School Data Change"
            actionLabel="Submit"
            onClose={useSchoolDataChanghe.onClose}
            onSubmit={useSchoolDataChanghe.onClose}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
        />
    )
}

export default SchoolDataChangeModel;
