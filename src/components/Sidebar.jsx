import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faMapMarkerAlt,
  faUsers,
  faHandHoldingUsd,
  faMoneyBillWave,
  faCreditCard,
  faExchangeAlt,
  faCalculator,
  faMoneyCheckAlt
} from '@fortawesome/free-solid-svg-icons';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo">SMART SACCO</div>
      <div className="user">Eng Gregory Steve</div>
      <ul className="nav-menu">
        <li className="active">
          <a href="#">
            <FontAwesomeIcon icon={faTachometerAlt} className="icon" />
            Dashboard
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="icon" />
            Branches
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faUsers} className="icon" />
            Clients
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faHandHoldingUsd} className="icon" />
            Loans
            <span className="badge">3</span>
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faMoneyBillWave} className="icon" />
            Repayments
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faCreditCard} className="icon" />
            Accounts
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faExchangeAlt} className="icon" />
            Transactions
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faCalculator} className="icon" />
            Expense
          </a>
        </li>
        <li>
          <a href="#">
            <FontAwesomeIcon icon={faMoneyCheckAlt} className="icon" />
            Deposit Methods
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
