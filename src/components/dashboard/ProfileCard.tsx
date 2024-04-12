"use client";


import React, {useState} from "react";
import {Dropdown} from "react-bootstrap";
import {updateCateringProfile, updateCateringProfileImage} from "@/app/services/cateringService";

interface ProfileCardProps {
    profileName: string;
    profileType: string;
    img?: string;
    email: string;

}

const ProfileCard: React.FC<ProfileCardProps> = ({profileName, profileType, img, email}) => {
    const defaultImage = "https://s3.foodhub.duckdns.org/foodhub/profile-default-svgrepo-com.svg";
    const imageSrc = img && img.trim() !== "" ? img : defaultImage;
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleFileInputChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const id = localStorage.getItem('id'); // Replace with your actual localStorage key
            const token = localStorage.getItem('token'); // Replace with your actual localStorage key

            if (id && token) {
                try {
                    const response = await updateCateringProfileImage(id, token, {
                        file: file
                    });

                    // Handle response
                    console.log('Profile updated successfully', response);

                    // Reload the page
                    window.location.reload();
                } catch (error) {
                    console.error('Error updating profile', error);
                }
            }
        }
    };

    return (
        <div className="row pt-4 ">
            <div className="col-lg-12">
                <div className="profile card card-body px-3 pt-3 pb-0">
                    <div className="profile-head">
                        <div className="profile-info">
                            <div className="profile-photo">
                                <img src={imageSrc} className="img-fluid rounded-circle" alt=""/>
                            </div>
                            <div className="profile-details">
                                <div className="profile-name px-3 pt-2">
                                    <h4 className="text-primary mb-0">{profileName}</h4>
                                    <p>{profileType}</p>
                                </div>
                                <div className="profile-email px-2 pt-2">
                                    <h4 className="text-muted mb-0">{email}</h4>
                                    <p>Email</p>
                                </div>

                                { profileType=="Catering" && (
                                    <Dropdown className="ms-auto dropdown">
                                        <Dropdown.Toggle variant="primary" id="dropdown-basic"
                                                         className="btn btn-primary light d-flex align-items-center">

                                        </Dropdown.Toggle>

                                        <Dropdown.Menu className="dropdown-menu">
                                            <Dropdown.Item href="#/monday"><i className="fi fi-rr-graphic-style me-2"></i>Change
                                                profile image
                                                <div>
                                                    <input
                                                        type="file"
                                                        // hidden
                                                        onChange={handleFileInputChange}
                                                    />
                                                </div>
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfileCard;
