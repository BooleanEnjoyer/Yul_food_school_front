import React, {useEffect, useState} from 'react';
import $ from 'jquery';
import 'datatables.net';

interface Student {
    id: number;
    firstName: string;
    lastName: string;
    // inne pola studenta
}

interface Meal {
    id: number;
    name: string;
    // inne pola posiłku
}

interface MealOrder {
    meal: Meal;
    mealOrderStudents: {
        mealOrderId: number,
        student: Student
    }[];
    quantity: number;
}

interface TableDataRow {
    address: string;
    name: string;
    dateOfDelivery: string;
    timeOfDelivery: string;
    menuPositions: string[];
    orderState: string;
    mealOrders: MealOrder[];
}

interface TableProps {
    data: TableDataRow[];
    isInDelivery?: boolean;
    isNewOrder?: boolean;
    isActionButton?: boolean;
    isMoveButton?: boolean;
    isSeeButton?: boolean;
    seeAction?: (rowData: TableDataRow) => void;
    moveButtonName?: string;
    actionButtonName?: string;
    seeOrderState?: boolean;
    actionButton?: (orderIds: number[]) => void;
    inPreparationActionButton?: (orderIds: number[]) => void;
    mapAction?: (address: string, name: string) => void;
    rejectedButton?: (orderIds: number[]) => void;
    isSeeMap?: boolean;
    isSchool?: boolean;
}

const DeliveryTable: React.FC<TableProps> = ({
                                                 data,
                                                 isInDelivery,
                                                 isActionButton,
                                                 actionButtonName,
                                                 isMoveButton,
                                                 moveButtonName,
                                                 isSeeButton,
                                                 seeOrderState,
                                                 seeAction,
                                                 actionButton,
                                                 inPreparationActionButton,
                                                 mapAction,
                                                 isSeeMap,
                                                 isSchool,
                                                 rejectedButton
                                             }) => {
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

    function getBadgeClass(orderState: string) {
        switch (orderState) {
            case 'PAID':
            case 'ACCEPTED':
            case 'RECEIVED':
                return 'badge-success';
            case 'NEW':
            case 'CANCELED':
                return 'badge-warning';
            case 'IN_PREPARATION':
            case 'READY_FOR_DELIVERY':
                return 'badge-primary';
            case 'IN_DELIVERY':
            case 'REJECTED':
                return 'badge-danger';
            default:
                return 'badge-secondary';
        }
    }

    useEffect(() => {
        const table = $('#deliveryTable').DataTable({
            searching: false,
            // select: false,
            paging: true,
            lengthChange: false,

            // order: false,
            columnDefs: [
                {"width": "25%", "targets": 0},  // Order ID
                {"width": "15%", "targets": 1},  // Date
                {"width": "30%", "targets": 2},  // Menu Position
                {"width": "20%", orderable: false, "targets": 3}   // Search/Action Icon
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

    function getStatusTitle(orderState: string) {
        switch (orderState) {
            case 'PAID':
                return 'Paid';
            case 'ACCEPTED':
                return 'Accepted';
            case 'RECEIVED':
                return 'Received';
            case 'NEW':
                return 'New';
            case 'CANCELED':
                return 'Canceled';
            case 'IN_PREPARATION':
                return 'In Preparation';
            case 'READY_FOR_DELIVERY':
                return 'Ready for Delivery';
            case 'IN_DELIVERY':
                return 'In Delivery';
            case 'REJECTED':
                return 'Rejected';
            default:
                return 'Unknown order status';
        }
    }

    return (
        <div className="row">
            <div className="col-12">
                <div className="table-responsive">
                    <table id="deliveryTable" className="display mb-4 dataTablesCard">
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Date</th>

                            <th>Menu Position</th>
                            {seeOrderState && (

                                <th>State</th>

                            )}
                            <th className="text-end">Action</th>

                        </tr>
                        </thead>
                        <tbody>
                        {data.map((row, index) => (
                            <tr key={index}>
                                <td className="mb-0 fs--1">
                                    <div className='row'>
                                        <div className='alternative-link-text'>
                                            {row.name}
                                        </div>
                                        <div>
                                            {row.address}
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="row">
                                        <div className='font-w500 fs-14'>
                                            {row.dateOfDelivery}
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    {expandedRows.has(index) ?
                                        row.menuPositions.map((item, i) => (
                                            <div key={i}>{item}</div>
                                        )) :
                                        row.menuPositions.slice(0, 2).map((item, i) => (
                                            <div key={i}>{item}</div>
                                        ))
                                    }
                                    {row.menuPositions.length > 2 &&
                                        <div
                                            className='text-blue cursor-pointer font-w600'
                                            onClick={() => toggleRowExpansion(index)}
                                        >
                                            {expandedRows.has(index) ? "Show less" : `In total, ${row.menuPositions.length} items - show all`}
                                        </div>
                                    }
                                </td>
                                {seeOrderState && (

                                    <td>
                                        <div>
                                            <div className={`badge light  ${getBadgeClass(row.orderState)}`}>
                                                {getStatusTitle(row.orderState)}
                                            </div>
                                        </div>
                                    </td>
                                )}
                                <td>
                                    {/*{isInDelivery && (*/}
                                    {/*    <div className='row justify-content-end'>*/}
                                    {/*        <div className='col-sm-9 '>*/}
                                    {/*            <button type="button" className="btn btn-sm btn-success">Confirm*/}
                                    {/*                Pickup*/}
                                    {/*            </button>*/}
                                    {/*        </div>*/}
                                    {/*        <div className='col-sm-3'>*/}
                                    {/*            <button*/}
                                    {/*                className="btn btn-sm light btn-warning w-space-no fs-16 justify-content-center">*/}
                                    {/*                <i className="fi fi-rr-triangle-warning"></i>*/}
                                    {/*            </button>*/}
                                    {/*        </div>*/}
                                    {/*    </div>*/}
                                    {/*)}*/}

                                    {isSeeMap && (
                                        <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                            <button
                                                className="btn btn-sm light btn-info w-space-no fs-16 justify-content-center"
                                                    onClick={() => mapAction && mapAction(row.address, row.name)}>
                                                    <i className="fi fi-rs-route"></i>
                                                </button>
                                            </div>

                                    )}

                                    {rejectedButton  && (
                                            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                                <button
                                                    className="btn btn-sm light btn-danger w-space-no fs-16 justify-content-center"
                                                    onClick={() => rejectedButton && rejectedButton(
                                                        row.mealOrders.flatMap(mealOrder =>
                                                            mealOrder.mealOrderStudents.map(mos => mos.mealOrderId)
                                                        )
                                                    )}>
                                                    <i className="fi fi-br-vote-nay"></i>
                                                </button>
                                            </div>
                                        )
                                    }

                                    {isActionButton && (
                                        <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                            {row.orderState === "ACCEPTED" ? (
                                                <button type="button"
                                                        className="btn btn-sm btn-success"
                                                        onClick={() => inPreparationActionButton && inPreparationActionButton(
                                                            row.mealOrders.flatMap(mealOrder =>
                                                                mealOrder.mealOrderStudents.map(mos => mos.mealOrderId)
                                                            )
                                                        )}>
                                                    To Preparation
                                                </button>
                                            ) : (row.orderState === "IN_DELIVERY" && !isSchool ? (
                                                <></>
                                            ) : (
                                                <button type="button"
                                                        className="btn btn-sm btn-success"
                                                        onClick={() => actionButton && actionButton(
                                                            row.mealOrders.flatMap(mealOrder =>
                                                                mealOrder.mealOrderStudents.map(mos => mos.mealOrderId)
                                                            )
                                                        )}>
                                                    {actionButtonName}
                                                </button>
                                            ))}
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
