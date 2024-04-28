"use client";
import { useEffect, useState } from 'react';
import QRCode from "react-qr-code";
import useStudentModalEdit from "@/app/hooks/useStudentModalEdit";
import { useRouter } from 'next/navigation';
import { getNewStudentCard } from "@/app/services/parentService";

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
interface ChildCardProps {
  id: number,
  firstName: string,
  lastName: string,
  dateOfBirth: string,
  allergens: Allergy[],
  schoolName: string,
  childQR: string,
dateQR:string
}
const ChildCard: React.FC<ChildCardProps> = ({ id, firstName, lastName, schoolName, dateOfBirth, allergens, childQR, dateQR }) => {
  const [showAllAllergens, setShowAllAllergens] = useState(false);
  const [qrCodeLink, setQrCodeLink] = useState(childQR);
  const [qrCodeDate, setQrCodeDate] = useState(dateQR);

  const handleShowAllAllergens = () => {
    setShowAllAllergens(!showAllAllergens);
  };
  const displayedAllergens = showAllAllergens ? allergens : allergens?.slice(0, 3);
  const studentModalEdit = useStudentModalEdit();
  const router = useRouter();
  const editChild = (studentId: string) => {
    localStorage.setItem('studentId', studentId);
    studentModalEdit.onOpen();
  }
  const token = localStorage.getItem('token');
  const parentId = localStorage.getItem('id');
  const [studentCardUpdateData, setStudentCardUpdateData] = useState<StudentCard | null>(null);
  const generateQR = async (studentId: string) => {
    if (parentId && token) {
      try {
        const data = await getNewStudentCard(parentId, token, studentId)
        setStudentCardUpdateData(data);
        setQrCodeLink(data.secret)
        setQrCodeDate(data.expirationDate);
      } catch (error) {
        console.error("Error fetching student data:", error);
      }
    }
  }
 



  return (
    <div className="col-xl-6 mt-4 px-2">
      <div className="card">
        <div className="row card-body child-card col-xl-12">
          <div className="col-xl-6 d-flex flex-column align-items-center">
            <QRCode
              value={qrCodeLink}
              size={256}
              style={{ height: "auto", maxWidth: "200px", width: "100%" }}
              viewBox={`0 0 256 256`} />
            <div className="text-center mt-3">Expiration date <span id="codeDate">{qrCodeDate}</span></div>
          </div>
          <div className="col-xl-6 d-flex flex-column justify-content-between">
            <div className="media-body">
              <h3 className="mb-1">{firstName} {lastName}</h3>
              <h4 className="mb-0">{schoolName}</h4>
              <h4 className="mb-0">{dateOfBirth}</h4>
              <h4 className="mb-0"></h4>
              {allergens && allergens.length > 0 ? (
                <div className="mb-0 mt-2">
                  Allergies:
                  <ul className="nav nav-pills allergens mb-4 light">
                    {displayedAllergens?.map((tag) => (
                      <span key={tag.id} className="badge badge-info light me-1 my-1">
                        {tag.name}
                      </span>
                    ))}
                    {allergens.length > 3 && (
                      <button onClick={handleShowAllAllergens} className="badge badge-rounded badge-outline-info me-1">
                        {showAllAllergens ? 'Show Less' : 'Show All'}
                      </button>
                    )}
                  </ul>
                </div>
              ) : (
                ''
              )}

            </div>
            <div className="w-100 mb-0 d-flex flex-row justify-content-between ">
              <button className="btn light btn-primary px-4" onClick={() =>generateQR(id.toString())}>
                Generate QR
              </button>
              <button className="btn light btn-primary px-4" onClick={() => editChild(id.toString())}>
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChildCard;
