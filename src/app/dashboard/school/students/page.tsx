"use client";
import useStudentModal from "@/app/hooks/useStudentModal";
import PageHeader from "@/components/dashboard/PageHeader";

import {useCallback, useEffect, useRef, useState} from "react";
import dynamic from "next/dynamic";
import {deleteStudent, getAllStudents, getStudent, importStudentsCSV} from "@/app/services/schoolService";
import useStudentModalEdit from "@/app/hooks/useStudentModalEdit";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';

const StudentsTableWithNoSSR = dynamic(
    () => import('@/components/dashboard/tables/StudentsTable'),
    {ssr: false}
);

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

interface StudentRecord {
    name: string;
    dateOfBirth: string;
    parentEmail: string;
    parentName: string;
    phone: string;
}

export default function Students() {
    const [dataRecords, setDataRecords] = useState<StudentRecord[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [inputKey, setInputKey] = useState(Date.now());

    const childInfoModel = useStudentModal();
    const studentModalEdit = useStudentModalEdit();

    const fetchData = async () => {
        const id = localStorage.getItem('id'); // Replace with actual key
        const token = localStorage.getItem('token'); // Replace with actual key

        if (id && token) {
            getAllStudents(id, token)
                .then((data: StudentData[]) => { // Annotate the response data with the StudentData[] type
                    setDataRecords(data.map((student: StudentData) => ({
                        id: student.id,
                        name: `${student.firstName} ${student.lastName}`,
                        personalIdNumber: student.personalIdNumber,
                        dateOfBirth: student.dateOfBirth,
                        parentEmail: student.parentEmail,
                        parentName: `${student.parentFirstName} ${student.parentLastName}`,
                        phone: student.parentPhoneNumber
                    })));
                })
                .catch(error => console.error('Error fetching students:', error));
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };
    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const id = localStorage.getItem('id'); // Replace with actual key
            const token = localStorage.getItem('token'); // Replace with actual key

            if (id && token) {
                try {
                    const response = await importStudentsCSV(id, token, file);
                    setInputKey(Date.now());
                    console.log(response);
                    if (response.success == true) {
                       toast.success('Students imported successfully');
                    } else {
                        toast.error(response.message);
                    }
                    await fetchData();
                } catch (error) {
                    console.error("Error importing student CSV:", error);
                    toast.error("Error importing student CSV");
                }
            } else {
                toast.error("School ID or token is missing");
                console.error("School ID or token is missing");
            }
        }
    }
    const dellStudent = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const studentId = localStorage.getItem('studentId');

        if (id && token && studentId) {
            Swal.fire({
                title: 'Are you sure?',
                text: `Do you really want to delete student?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const data = await deleteStudent(id, token, studentId);
                        toast.success(`Student ${studentId} deleted from school`);
                        await fetchData();
                        console.log(data);
                    } catch (error) {
                        toast.error('Error deleting student')
                        console.error("Error deleting student:", error);
                    }
                }
            });
        } else {
            toast.error('ID or token is not valid')
            console.error("ID or token is not valid");
        }
    };

    return (
        <div>

            <div className="container-fluid">
                <PageHeader name="Students"
                            description="Here you can oversee and manage all the students enrolled in the school. "
                            textColor="primary"
                            showStudentManagement={true}
                            addStudentAction={childInfoModel.onOpen}
                            importStudentsAction={handleImportClick}
                            actionUser="child"
                />
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{display: 'none'}}
                    accept=".csv"
                    key={inputKey}
                />
                <div className="card">
                    <div className="ms-3 me-3 mt-4">
                        <StudentsTableWithNoSSR
                            data={dataRecords}
                            editAction={studentModalEdit.onOpen}
                            delAction={dellStudent}
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}
