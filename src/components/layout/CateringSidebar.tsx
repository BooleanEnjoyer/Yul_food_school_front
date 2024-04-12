import $ from 'jquery';
import 'metismenu/dist/metisMenu.css';
import 'metismenu';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faDesktop, faGear, faChartBar, faTruck, faMap} from '@fortawesome/free-solid-svg-icons';
import React, {FC, useEffect} from 'react';

interface SidebarProps {
    isVisible: boolean;
}

const CateringSidebar: FC<SidebarProps> = ({isVisible}) => {
    useEffect(() => {
        $("#menu").metisMenu();
    }, []);
    return (
        <div className={`deznav ${isVisible ? 'visible' : 'non-visible'}`}>
            <div className="deznav-scroll">
                <ul className="metismenu" id="menu">
                    <li>
                        <a href="/dashboard/catering/profile">
                            <i className="fi fi-sr-user"></i>
                            <span className="nav-text"> Profile </span>
                        </a>
                    </li>

                    <li><a href="/dashboard/catering/productList">
                        <i className="fi fi-sr-apple-whole"></i>
                        <span className="nav-text"> Product </span>
                    </a>
                    </li>
                    <li><a href="/dashboard/catering/menuList">
                        <i className="fi fi-sr-room-service"></i>
                        <span className="nav-text"> Menu </span>
                    </a>
                    </li>
                    <li><a className="ai-icon" href="/dashboard/catering/delivery" aria-expanded="false">
                        <FontAwesomeIcon icon={faTruck}/>
                        <span className="nav-text">Orders</span>
                    </a>
                    </li>
                    <li><a className="ai-icon" href="/dashboard/catering/routemap" aria-expanded="false">
                        <i className="fi fi-ss-route"></i>
                        <span className="nav-text">Route Calculate </span>
                    </a>
                    </li>
                </ul>
            </div>
        </div>
    )
}
export default CateringSidebar;
