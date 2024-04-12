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
    delAction?: () => void;
    editAction?: () => void;
}

const columns = [
    { headerName: "Name", field: "name" },
  ];


const CateringsTable: React.FC<TableProps> = ({ data, editAction, delAction }) => {

    useEffect(() => {
        const table = $('#example1').DataTable({
            searching: true,
            paging: true,
            lengthChange: true,

            columnDefs: [
                { orderable: false, targets: 0 },
                { orderable: false, targets: 1 }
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

    const delActionButton = async (id:string) => {
        if(delAction){
            localStorage.setItem("allergenId", id)
            delAction()
        }
    }

    const editActionButton = async (id:string) => {
        if (editAction) {
            localStorage.setItem("allergenId", id)
            editAction()
        }
    }

    return (

        <div className="row">
            <div className="col-12">
                <div className="table-responsive">
                    <table id="example1" className="display mb-4 dataTablesCard"  >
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
                                <tr key={index} className="col-12">
                                    <td className="mb-0 fs--1 col-7 col-sm-8 col-lg-9 col-xl-10">
                                        <div className="row ps-3">
                                                {row.name}
                                        </div>
                                    </td>
                                    
                                    <td className="col-5 col-sm-4 col-lg-3 col-xl-2">
                                        <div className="row">
                                            <div className="col-6">
                                                <button className="btn btn-sm light btn-warning w-space-no fs-16 justify-content-center" onClick={() =>  
                                                    delActionButton(row.id) }>
                                                    <i className="fi fi-rr-trash" ></i>
                                                </button>
                                            </div>
                                            <div className="col-6">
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

export default CateringsTable;
