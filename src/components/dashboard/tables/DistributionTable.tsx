import React, {useState, useEffect} from 'react';
import $ from 'jquery';
import 'datatables.net';

interface TableDataRow {
    studentName: string;
    parentName?: string;
    email: string;
    phone?: string;
    cateringName: string;
    menuPosition: string;
    dateOfDelivery: string;
    mealOrderId: number;
}

interface TableProps {
    data: TableDataRow[];
    isActionButton?: boolean;
    isMoveButton?: boolean;
    isSeeButton?: boolean;
    seeAction?: (rowData: TableDataRow) => void;
    moveButtonName?: string;
    actionButtonName?: string;
    actionButton?: (orderIds: number[]) => void;
}

const DeliveryTable: React.FC<TableProps> = ({
                                                 data, isActionButton,
                                                 actionButtonName,
                                                 isMoveButton,
                                                 moveButtonName,
                                                 isSeeButton,

                                                 seeAction,
                                                 actionButton
                                             }) => {
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

    useEffect(() => {
        const table = $('#deliveryTable').DataTable({
            searching: false,
            // select: false,
            paging: true,
            lengthChange: false,

            // order: false,
            columnDefs: [
                {"width": "30%", "targets": 0},  // Customer name
                {"width": "15%", "targets": 1},  // Catering name
                {"width": "20%", "targets": 2},  // Menu Position
                {"width": "20%", "targets": 3},  // Menu Position
                {"width": "15%", orderable: false, "targets": 4}   // Action
            ],
        });

        return () => {
            table.destroy();
        };
    }, []);

    const toggleRowExpansion = (index: number) => {
        setExpandedRows(prevState => {
            const newExpandedRows = new Set(prevState);
            if (newExpandedRows.has(index)) {
                newExpandedRows.delete(index);
            } else {
                newExpandedRows.add(index);
            }
            return newExpandedRows;
        });
    };

    return (
        <div className="row">
            <div className="col-12">
                <div className="table-responsive">
                    <table id="deliveryTable" className="display mb-4 dataTablesCard">
                        <thead>
                        <tr>
                            <th>Customer Name</th>
                            <th>Date</th>
                            <th>Catering Name</th>
                            <th>Menu Position</th>
                            <th className="text-end">Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {data.map((row, index) => (
                            <tr key={index}>
                                <td className="mb-0 fs--1">
                                    <td className="mb-0 fs--1">
                                        <div className="row">
                                            <div className="col-12 fs-12">
                                                <div
                                                    className="mb-2 fs-16 alternative-link-text">{row.studentName}</div>

                                                {row.parentName && (
                                                    <div className="d-flex align-items-center mb-2">
                                                        <i className="fi fi-sr-user me-2"></i>
                                                        <span>{row.parentName}</span>
                                                    </div>
                                                )}
                                                <div className="d-flex align-items-center">
                                                    <i className="fi fi-sr-envelope me-2"></i>
                                                    <span className="me-4">{row.email}</span>

                                                    {row.phone && (
                                                        <><i
                                                            className="fi fi-sr-phone-flip me-2"></i><span>{row.phone}</span></>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </td>
                                <td>
                                    <div className="row">
                                        <div className='font-w500 fs-14'>
                                            {row.dateOfDelivery}
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="row">
                                        {row.cateringName}
                                    </div>
                                </td>
                                <td>
                                    {row.menuPosition}
                                </td>
                                <td>
                                    {isActionButton && (
                                        <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                            <button type="button"
                                                    className="btn btn-sm btn-success"
                                                    onClick={() => actionButton && actionButton(
                                                        [row.mealOrderId]
                                                    )}>
                                                {actionButtonName}
                                            </button>
                                        </div>
                                    )}


                                    {isMoveButton && (
                                        <div className="row text-end">
                                            <div>
                                                Move to:
                                            </div>
                                            <div className='font-w600 text-blue'>
                                                {moveButtonName}
                                            </div>
                                        </div>
                                    )}

                                    {isSeeButton && (
                                        <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                            <button
                                                className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center"
                                                onClick={() => seeAction && seeAction(row)}>
                                                <i className="fi fi-rr-search"></i>
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
};

export default DeliveryTable;
