"use client";

import React, { useEffect } from "react";
import $ from 'jquery';
import 'datatables.net';

interface TableColumn {
    headerName: string;
    field: string;
}

interface TableDataRow {
    [key: string]: any;
}

interface TableProps {
    data: TableDataRow[];
    editAction?: () => void;
    delAction?: () => void;
}

const columns = [
    { headerName: "Name", field: "name" },
    { headerName: "Email", field: "email" },
    { headerName: "Phone", field: "phone" },
  ];


const ParentsTable: React.FC<TableProps> = ({ data, editAction, delAction }) => {

    useEffect(() => {
        const table = $('#example3').DataTable({
            searching: true,
            paging: true,
            lengthChange: true,

            columnDefs: [
                { orderable: false, targets: 0 },
                { orderable: false, targets: 3 }
            ],
            // order: false
        });

        $('#example tbody').on('click', 'tr', function () {
            var data = table.row(this).data();
        });
        return () => {
            table.destroy();
        };
    }, []);

    const editActionButton = async (id:string) => {
        if (editAction) {
            localStorage.setItem("parentId", id)
            console.log("parentId button",localStorage.getItem("parentId"))
            editAction()
        }
    }

    const delActionButton = async (id:string) => {
        if(delAction){
            localStorage.setItem("parentId", id)
            console.log("parentId button",localStorage.getItem("parentId"))
            delAction()
        }
    }

    return (

        <div className="row">
            <div className="col-12">
                <div className="table-responsive">
                <table id="example3" className="display mb-4 dataTablesCard"  >
                        <thead>
                            <tr>
                                {columns.map((column, index) => (
                                    <th key={index}>{column.headerName}</th>
                                ))}
                                <th className="text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, index) => (
                                <tr key={index}>
                                    <td className="mb-0 fs--1">
                                        <div className="row">
                                            <div className="alternative-link-text mb-1">
                                                <i className="fi fi-sr-user me-2"></i>
                                                {row.name}
                                            </div>
                                            
                                        </div>
                                    </td>
                                    <td >{row.email}</td>    
                                    <td>{row.phone}</td>
                                    <td>
                                        <div className="row">
                                            <div className="col-0 col-xl-4"></div>
                                            <div className="col-xl-4 mb-3">
                                                <button className="btn btn-sm light btn-warning w-space-no fs-16 justify-content-center" onClick={() =>  
                                                    delActionButton(row.id) }>
                                                    <i className="fi fi-rr-trash" ></i>
                                                </button>
                                            </div>
                                            <div className="col-xl-4">
                                                <button className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center" 
                                                onClick={() => editActionButton(row.id)}>
                                                    <i className="fi fi-rr-pencil"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    )
}

export default ParentsTable;
