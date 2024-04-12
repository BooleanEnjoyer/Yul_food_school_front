"use client";

import {OverlayTrigger, Tooltip} from 'react-bootstrap';

const csvFormatTooltip = (
    <Tooltip id="csv-tooltip" className="custom-tooltip">
        👋 Aby prawidłowo zaimportować dane uczniów, upewnij się, że Twój plik CSV zawiera informacje w następującym
        formacie:<br/>
        <strong>Numer legitymacji, Imię, Nazwisko, Data urodzenia, Imię rodzica, Nazwisko rodzica, Email rodzica, Numer
            telefonu rodzica. </strong>
        Oto przykładowy wiersz:<br/>
        <code>Numer legitymacji, Imię, Nazwisko, Data urodzenia, Imię rodzica, Nazwisko rodzica, Email rodzica, Numer
            telefonu rodzica</code><br/>
        <code>12345, Jan, Kowalski, 2005.04.12, Anna, Kowalska, anna.kowalska@example.com, 500-600-700</code><br/>
    </Tooltip>
);


interface PageHeaderProps {
    name: string;
    description: string;
    showTimeDropdown?: boolean;
    textColor?: 'primary' | 'black';
    showStudentManagement?: boolean;
    showManagement?: boolean;
    addStudentAction?: () => void;
    addProductAction?: () => void;
    importStudentsAction?: () => void;
    textManagement?: string
    actionUser?: string
    configAction?: () => void;
    ifConf?: boolean
}

const PageHeader: React.FC<PageHeaderProps> = ({
                                                   name,
                                                   description,
                                                   showTimeDropdown,
                                                   textColor = 'primary',
                                                   showStudentManagement,
                                                   addStudentAction,
                                                   showManagement,
                                                   addProductAction,
                                                   textManagement,
                                                   importStudentsAction,
                                                   actionUser,
                                                   configAction,
                                                   ifConf
                                               }) => {
    const textColorClass = textColor === 'black' ? 'text-black' : 'text-primary';
    return (
        <div className="container-fluid">
            <div className="form-head d-flex my-3 align-items-start">
                <div className="me-auto d-none d-lg-block">
                    <h2 className={`${textColorClass} font-w600 mb-0`}>{name}</h2>
                    <p className="mb-0">{description}</p>
                </div>
                {showTimeDropdown && (
                    <div className="dropdown  ms-3">
                        <button type="button" className="btn btn-primary light d-flex align-items-center svg-btn"
                                data-bs-toggle="dropdown" aria-expanded="false">
                            <img className="icon-calendar" src="../images/svg/icon-calendar.svg" alt="icon-calendar"/>
                            <span className="fs-16 ms-3">Today</span>
                            <i className="fa fa-angle-down scale5 ms-3"></i>
                        </button>
                        <div className="dropdown-menu dropdown-menu-right">
                            <a className="dropdown-item" href="#">Monday</a>
                            <a className="dropdown-item" href="#">Tuesday</a>
                            <a className="dropdown-item" href="#">Wednesday</a>
                            <a className="dropdown-item" href="#">Thursday</a>
                            <a className="dropdown-item" href="#">Friday</a>
                            <a className="dropdown-item" href="#">Saturday</a>
                            <a className="dropdown-item" href="#">Sunday</a>
                        </div>
                    </div>
                )}
                {showStudentManagement && (
                    <div className="row">
                        <div className="col-xl-6 pe-0 mb-3">
                            <button type="button" className="btn btn-primary light svg-btn me-2"
                                    onClick={addStudentAction}>
                                <span className="fs-16">Add {actionUser}</span>
                            </button>
                        </div>

                        {ifConf && (
                            <div className="col-xl-6 pe-0 mb-3">
                                <button type="button" className="text-nowrap btn btn-primary light svg-btn me-2"
                                        onClick={configAction}>
                                    <span className="fs-16">Change config</span>
                                </button>
                            </div>
                        )}


                        {actionUser === "child" ?
                            <div className="col-xl-6 ps-0">
                                <OverlayTrigger placement="top" overlay={csvFormatTooltip}>
                                    <button type="button"
                                            className="btn btn-primary light d-flex align-items-center svg-btn"
                                            onClick={importStudentsAction}>
                                        <i className="fi fi-rr-file-import"></i>
                                        <span className="fs-16 ms-3">Import</span>
                                    </button>
                                </OverlayTrigger>

                            </div>
                            : ""}
                    </div>
                )}
                {showManagement && (
                    <div className="row">
                        <div className="pe-0">
                            <button type="button" className="btn btn-primary light svg-btn me-2"
                                    onClick={addProductAction}>
                                <span className="fs-16">{textManagement}</span>
                            </button>
                        </div>
                    </div>
                )}


            </div>
        </div>

    )
}

export default PageHeader;
