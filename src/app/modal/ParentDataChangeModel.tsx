'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useParentDataEditModal from "@/app/hooks/useParentDataChangeModal";
import toast from "react-hot-toast";
import { validateName, validateTaxpayerId, validateAddress, validateFirstName, validateLastName } from "../validation/cateringModalValidation";
import { validateEmail, validatePhoneNumber } from "../validation/studentModalValidation";
import { getParentProfile, updateParent } from "../services/adminService";
import { validateImageFile } from "../validation/mealModalValidators";

const ParentDataEditModal = () => {

  const useParentDataChange = useParentDataEditModal();
  const [isLoading, setIsLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const [firstNameError, setFirstNameError] = useState<string>();
  const [lastNameError, setLastNameError] = useState<string>();
  const [emailError, setEmailError] = useState<string>();
  const [phoneNumberError, setPhoneNumberError] = useState<string>();




  const getAll = async () => {
    const parentId = localStorage.getItem('parentId');
    console.log("parentId", parentId)
    const token = localStorage.getItem('token');
    if (token && parentId) {
      try {
        const data = await getParentProfile( token, parentId);
        console.log(data)
        setFirstName(data.firstName);
        setEmail(data.user.email);
        setPhoneNumber(data.phoneNumber);
        setLastName(data.lastName);
      } catch (error) {
        console.error("Error fetching parent data:", error);
      }
    } else {
      console.error("id or token is not valid");
    }
  };

  useEffect(() => {
    if (useParentDataChange.isOpen) {
      getAll();
    }

  }, [useParentDataChange.isOpen]);



  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailError(validateEmail(e.target.value));
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
    setPhoneNumberError(validatePhoneNumber(e.target.value));
  };
  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value);
    setFirstNameError(validateFirstName(e.target.value));
  };
  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastName(e.target.value);
    setLastNameError(validateLastName(e.target.value));
  };

  const resetErrors = () => {
    setFirstNameError(undefined);
    setLastNameError(undefined);
    setEmailError(undefined);
    setPhoneNumberError(undefined);
  };




  const handleSubmit = async () => {
    setIsLoading(true);

    const firstNameErrorMess = validateFirstName(firstName)
    const lastNameErrorMess = validateLastName(lastName)
    setFirstNameError(firstNameErrorMess);
    setLastNameError(lastNameErrorMess);
    setEmailError(validateEmail(email));
    setPhoneNumberError(validatePhoneNumber(phoneNumber));

    const isFormValid = !(
      firstNameErrorMess || lastNameErrorMess || emailError
      || phoneNumberError
    );

    if (!isFormValid) {
      setIsLoading(false);
      return;
    }

    const parentData = {
      firstName: firstName,
      email: email,
      lastName: lastName,
      phoneNumber: phoneNumber,
    };

    try {
      const parentId = localStorage.getItem('parentId');
      const token = localStorage.getItem('token');
      console.log(parentData);
      if (parentId && token) {
        const response = await updateParent(token,parentId,  parentData);

        console.log(response);
        toast.success(`ParentData ${parentData.firstName} ${parentData.lastName} is edit`)
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
      useParentDataChange.onClose()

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
                  <label className="form-label">First name</label>
                  <input
                    type="text"
                    className={`form-control ${firstNameError ? "is-invalid" : ""}`}
                    value={firstName}
                    onChange={handleFirstNameChange}
                  />
                  {firstNameError && (
                    <div className="invalid-feedback">{firstNameError}</div>
                  )}
                  <div className="row mt-3">
                    <div className="col-12 col-lg-6 mb-3">
                      <label className="form-label">Last name</label>
                      <input
                        type="tel"
                        className={`form-control ${lastNameError ? "is-invalid" : ""
                          }`}
                        value={lastName}
                        onChange={handleLastNameChange}
                      />
                      {lastNameError && (
                        <div className="invalid-feedback">
                          {lastNameError}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="row mt-3">
                    <div className="col-12 col-lg-6 mb-3">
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
            </form>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <Modal
      disabled={isLoading}
      isOpen={useParentDataChange.isOpen}
      title="Edit Product"
      actionLabel="Submit"
      onClose={useParentDataChange.onClose}
      onSubmit={handleSubmit}
      body={bodyContent}
      secondaryAction={true}
      secondaryActionLabel="Cancel"
      size="xl"
    />
  )
}

export default ParentDataEditModal;
