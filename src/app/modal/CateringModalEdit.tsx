'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useCateringEditModal from "@/app/hooks/useCateringModalEdit";
import toast from "react-hot-toast";
import { validateName, validateTaxpayerId, validateAddress } from "../validation/cateringModalValidation";
import { validateEmail, validatePhoneNumber } from "../validation/studentModalValidation";
import { getCateringProfile, updateCateringProfile, updateCateringProfileImage } from "../services/adminService";
import { validateImageFile } from "../validation/mealModalValidators";

const CateringEditModal = () => {

    const useCateringChange = useCateringEditModal();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');
    const [taxpayerId, setTaxpayerId] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [img, setImg] = useState('');
    const [isImageFileChanged, setIsImageFileChanged] = useState(false);

    const [nameError, setNameError] = useState<string>();
    const [taxpayerIdError, setTaxpayerIdError] = useState<string>();
    const [emailError, setEmailError] = useState<string>();
    const [addressError, setAddressError] = useState<string>();
    const [phoneNumberError, setPhoneNumberError] = useState<string>();
    const [imageFileError, setImageFileError] = useState<string>();



    const imageUrl = imageFile
        ? URL.createObjectURL(imageFile)
        : (img ? img : "https://s3.foodhub.duckdns.org/foodhub/clip-add-image.png");

    const getAll = async () => {
        const cateringId = localStorage.getItem('cateringId');
        console.log("cateringId", cateringId)
        const token = localStorage.getItem('token');
        if (token && cateringId) {
            try {
                const data = await getCateringProfile(cateringId, token);
                console.log(data)
                setName(data.name);
                setEmail(data.email);
                setPhoneNumber(data.phoneNumber);
                setTaxpayerId(data.taxpayerId);
                setAddress(data.address);
                setImg(data.imagePath)
            } catch (error) {
                console.error("Error fetching student data:", error);
            }
        } else {
            console.error("id or token is not valid");
        }
    };

    useEffect(() => {
        if (useCateringChange.isOpen) {
            getAll();
        }

    }, [useCateringChange.isOpen]);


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
    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setImageFile(e.target.files[0]);
            setIsImageFileChanged(true);
        }
    };


    const handleSubmit = async () => {
        setIsLoading(true);
        // Perform validation and set error messages
        setNameError(validateName(name));
        setEmailError(validateEmail(email));
        setPhoneNumberError(validatePhoneNumber(phoneNumber));
        setTaxpayerIdError(validateTaxpayerId(taxpayerId));
        setAddressError(validateAddress(address));
        setImageFileError(validateImageFile(imageFile));

        const isFormValid = !(
            nameError  || emailError
            || phoneNumberError || taxpayerIdError || addressError 
        );

        if (!isFormValid) {
            setIsLoading(false);
            return;
        }

        const cateringData = {
            name: name,
            email: email,
            address: address,
            phoneNumber: phoneNumber,
            taxpayerId: taxpayerId,
        };

        try {
            const cateringId = localStorage.getItem('cateringId');
            const token = localStorage.getItem('token');
            console.log(cateringData);
            if (cateringId && token) {
                const response = await updateCateringProfile(cateringId, token, cateringData);
                if (isImageFileChanged && imageFile) {
                  const responseImage = await updateCateringProfileImage(cateringId, token, {
                      file: imageFile
                  });
              }                
              console.log(response);
                toast.success(`Catering ${cateringData.name} is edit`)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
            useCateringChange.onClose()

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
                      <img
                        src={imageUrl}
                        alt={"Catering"}
                        className="cateringLogo"
                        width={"100%"}
                      />
                      <div className="text-center mt-3">
                        <input
                          className={`form-control ${
                            imageFileError ? "is-invalid" : ""
                          }`}
                          type="file"
                          onChange={handleChange}
                        />
                      </div>
                      {imageFileError && (
                        <div className="invalid-feedback">{imageFileError}</div>
                      )}
                    </div>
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
      
                      <div className="row mt-3">
                        <div className="col-12 col-lg-6 mb-3">
                          <label className="form-label">NIP</label>
                          <input
                            type="text"
                            className={`form-control ${
                              taxpayerIdError ? "is-invalid" : ""
                            }`}
                            value={taxpayerId}
                            onChange={handleTaxpayerIdChange}
                          />
                          {taxpayerIdError && (
                            <div className="invalid-feedback">{taxpayerIdError}</div>
                          )}
                        </div>
                        <div className="col-12 col-lg-6 mb-3">
                          <label className="form-label">Phone number</label>
                          <input
                            type="tel"
                            className={`form-control ${
                              phoneNumberError ? "is-invalid" : ""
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
      
                      <div className="col-12 mb-3">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          className={`form-control ${
                            addressError ? "is-invalid" : ""
                          }`}
                          value={address}
                          onChange={handleAddressChange}
                        />
                        {addressError && (
                          <div className="invalid-feedback">{addressError}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      );
      
    return (
        <Modal
            disabled={isLoading}
            isOpen={useCateringChange.isOpen}
            title="Edit Product"
            actionLabel="Submit"
            onClose={useCateringChange.onClose}
            onSubmit={handleSubmit}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
        />
    )
}

export default CateringEditModal;
