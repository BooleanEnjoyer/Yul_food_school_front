import $ from 'jquery';
import 'metismenu/dist/metisMenu.css';
import 'metismenu';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCamera, faChartBar, faDesktop, faGear} from '@fortawesome/free-solid-svg-icons';
import React, {FC, useEffect} from 'react';

interface SidebarProps {
    isVisible: boolean;
}

const SchoolSidebar: FC<SidebarProps> = ({isVisible}) => {
    useEffect(() => {
        $("#menu").metisMenu();
    }, []);
    return (
        <div className={`deznav ${isVisible ? 'visible' : 'non-visible'}`}>
            <div className="deznav-scroll">
                <ul className="metismenu" id="menu">
                    <li><a href="/dashboard/school/students">
                        <i className="fi fi-sr-child-head"></i>
                        <span className="nav-text">Students</span>
                    </a></li>
                    <li><a href="/dashboard/school/profile">
                        <i className="fi fi-sr-user"></i>
                        <span className="nav-text">Profile</span>
                    </a></li>

                    <li><a className="has-arrow ai-icon" aria-expanded="false">
                        <i className="fi fi-rr-box-open"></i>
                        <span className="nav-text">Meal</span>
                    </a>
                        <ul aria-expanded="false">
                            <li><a href="/dashboard/school/delivery">Delivery Order</a></li>
                            <li><a href="/dashboard/school/distribution">Distribution Order</a></li>
                        </ul>
                    </li>
                    <li>
                        <a href="/dashboard/school/scan" aria-expanded="false">
                            <FontAwesomeIcon icon={faCamera}/>
                            <span className="nav-text">Scan</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    )
}
export default SchoolSidebar;
