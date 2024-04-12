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
    { headerName: "NIP", field: "nip" },
    { headerName: "Address", field: "Address" },
    {headerName: "State", field: "enabled"}
];


const CateringsTable: React.FC<TableProps> = ({ data, editAction, delAction }) => {

    useEffect(() => {
        const table = $('#example5').DataTable({
            searching: true,
            paging: true,
            lengthChange: true,

            columnDefs: [
                { orderable: false, targets: 0 },
                { orderable: false, targets: 5 }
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

    const editActionButton = async (id: string) => {
        if (editAction) {
            localStorage.setItem("cateringId", id)
            console.log("cateringId button", localStorage.getItem("cateringId"))
            editAction()
        }
    }

    const delActionButton = async (id: string) => {
        if (delAction) {
            localStorage.setItem("cateringId", id)
            console.log("cateringId button", localStorage.getItem("cateringId"))
            delAction()
        }
    }

    return (

        <div className="row">
            <div className="col-12">
                <div className="table-responsive">
                    <table id="example5" className="display mb-4 dataTablesCard"  >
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
                                        {row.name}
                                    </td>
                                    {/* <td className="w-space-no">{row.dateOfBirth}</td> */}
                                    <td>{row.email}</td>
                                    <td>{row.phoneNumber}</td>
                                    <td className="w-space-no">{row.taxpayerId}</td>
                                    <td>{row.address}</td>

                                    <td>{row.enabled ?
                                        <div className={`badge light badge-success`}>
                                            enabled
                                        </div> :<div className={`badge light badge-warning`}>
                                            disabled
                                        </div>
                                    }</td>
                                    <td>
                                        <div className="row">
                                            <div className="col-xl-4 mb-3">
                                                <button className="btn btn-sm light btn-warning w-space-no fs-16 justify-content-center" onClick={() =>
                                                    delActionButton(row.id)}>
                                                    <i className="fi fi-rr-trash" ></i>
                                                </button>
                                            </div>
                                            <div className="col-xl-4">
                                                <button className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center ms-2"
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

export default CateringsTable;
