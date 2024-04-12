"use client";
import $ from 'jquery';
import 'metismenu/dist/metisMenu.css';
import 'metismenu';
import React, { FC, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faCartShopping, faBuildingColumns, faBowlFood, faHandDots, faDesktop } from '@fortawesome/free-solid-svg-icons';

interface SidebarProps {
  isVisible: boolean;
}

const AdminSidebar: FC<SidebarProps> = ({ isVisible }) => {
  useEffect(() => {
    $("#menu").metisMenu();
  }, []);
  return (
    <div className={`deznav ${isVisible ? 'visible' : 'non-visible'}`}>
      <div className="deznav-scroll">
        <ul className="metismenu" id="menu">
          <li><a className="ai-icon text-nowrap" href="/dashboard/admin/schools" aria-expanded="false">
            <FontAwesomeIcon icon={faBuildingColumns} />
            Schools
          </a>
          </li>
          <li><a className="ai-icon text-nowrap" href="/dashboard/admin/caterings" aria-expanded="false">
            <FontAwesomeIcon icon={faCartShopping} />
            Caterings
          </a>
          </li>
          <li><a className="ai-icon text-nowrap" href="/dashboard/admin/allergens" aria-expanded="false">
            <FontAwesomeIcon icon={faHandDots} />
            Allergens
          </a>
          </li>
          <li><a className="ai-icon text-nowrap" href="/dashboard/admin/ingredients" aria-expanded="false">
            <FontAwesomeIcon icon={faBowlFood} />
            Ingredients
          </a>
          </li>
          <li><a className="ai-icon text-nowrap" href="/dashboard/admin/statistics" aria-expanded="false">
          <FontAwesomeIcon icon={faDesktop} />
            Statistics
          </a>
          </li>
        </ul>
      </div>
    </div>
  )
}



export default AdminSidebar;
