"use client";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import useParentDataChangeModal from "@/app/hooks/useParentDataChangeModal";


interface ParentProfileCardProps {
    firstName: string;
    lastName: string;
    // profileType: string;
    phone: string;
    email: string;

}

const ParentProfileCard: React.FC<ParentProfileCardProps> = ({ firstName, lastName, email, phone }) => {
    const parentDataChangeModel = useParentDataChangeModal();
    return (
        <div className="row pt-4 ">
            <div className="col-lg-12">
                <div className="profile card card-body px-3 pt-3 pb-0">
                    <div className="profile-head">
                        <div className="profile-info">
                            <div className="profile-details">
                                <div className="profile-name px-3 pt-2">
                                    <h4 className="text-primary mb-0">{firstName} {lastName}</h4>
                                    <p>Parents name</p>
                                </div>
                                <div className="profile-email px-2 pt-2">
                                    <h4 className="text-muted mb-0">{email}</h4>
                                    <p>Parents email</p>
                                </div>
                                <div className="profile-email px-2 pt-2">
                                    <h4 className="text-muted mb-0">{phone}</h4>
                                    <p>Parents phone</p>
                                </div>
                                <div className="ms-auto">
                                    {/* //parentDataChangeModel.onOpen */}
                                    <button type="submit" onClick={parentDataChangeModel.onOpen} className="btn btn-primary light sharp me-2" data-bs-toggle="dropdown" aria-expanded="true"><FontAwesomeIcon icon={faPen} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ParentProfileCard;
