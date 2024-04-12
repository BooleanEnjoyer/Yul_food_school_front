import $ from 'jquery';
import 'metismenu/dist/metisMenu.css';
import 'metismenu';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBowlFood, faBoxArchive, faUser, faDollarSign } from '@fortawesome/free-solid-svg-icons';import React, { FC, useEffect } from 'react';

interface SidebarProps {
  isVisible: boolean;
}
const ParentSidebar : FC<SidebarProps> = ({ isVisible}) => {
  useEffect(() => {
    $("#menu").metisMenu();
}, []); 
  return (
    <div className={`deznav ${isVisible ? 'visible' : 'non-visible'}`}>
      <div className="deznav-scroll">
        <ul className="metismenu" id="menu">
          <li><a href="/dashboard/parents/profile" className=" text-nowrap" aria-expanded="false">
          <FontAwesomeIcon icon={faUser} />
            <span className="nav-text">Account</span>
          </a>
          </li>
          <li><a href="/dashboard/parents/archive" className=" text-nowrap" aria-expanded="false">
          <FontAwesomeIcon icon={faBoxArchive} />
            <span className="nav-text">Archive</span>
          </a>
          </li>
          <li><a href="/dashboard/parents/offers" className=" text-nowrap" aria-expanded="false">
          <FontAwesomeIcon icon={faBowlFood} />
            <span className="nav-text">Offers</span>
          </a>
          </li>
          <li><a className="ai-icon" href="/dashboard/parents/calendar" aria-expanded="false">
            <i className="fi fi-sr-calendar-check"></i>
            <span className="nav-text">Calendar</span>
          </a>
          </li>
        </ul>

      </div>
    </div>
  )
}



export default ParentSidebar;
