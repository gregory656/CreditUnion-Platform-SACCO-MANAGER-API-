import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faHandHoldingUsd,
  faMoneyBillWave,
  faCreditCard,
  faExchangeAlt,
  faCalculator,
  faMoneyCheckAlt,
  faMapMarkerAlt,
  faChartLine,
  faPiggyBank,
  faWallet,
  faCoins
} from '@fortawesome/free-solid-svg-icons';

const DashboardContent = () => {
  const kpiData = [
    { title: 'Total Clients', metric: '140', icon: faUsers, color: 'red' },
    { title: 'Total Loans', metric: '1,126,020.00', icon: faHandHoldingUsd, color: 'blue' },
    { title: 'Pending Loans', metric: '45', icon: faMoneyBillWave, color: 'green' },
    { title: 'Active Accounts', metric: '89', icon: faCreditCard, color: 'orange' },
    { title: 'Total Transactions', metric: '2,340', icon: faExchangeAlt, color: 'purple' },
    { title: 'Monthly Revenue', metric: '150,000.00', icon: faCalculator, color: 'teal' },
    { title: 'Deposit Methods', metric: '12', icon: faMoneyCheckAlt, color: 'indigo' },
    { title: 'Branches', metric: '5', icon: faMapMarkerAlt, color: 'pink' },
    { title: 'Growth Rate', metric: '12.5%', icon: faChartLine, color: 'yellow' },
    { title: 'Savings Accounts', metric: '67', icon: faPiggyBank, color: 'cyan' },
    { title: 'Loan Repayments', metric: '980,000.00', icon: faWallet, color: 'gray' },
    { title: 'Total Deposits', metric: '2,500,000.00', icon: faCoins, color: 'brown' }
  ];

  return (
    <Container fluid className="dashboard-content">
      <h1>Dashboard</h1>
      <div className="kpi-grid">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="kpi-card">
            <Card.Body>
              <Card.Title>{kpi.title}</Card.Title>
              <div className="metric">{kpi.metric}</div>
              <a href="#" className="view-all">View All →</a>
            </Card.Body>
            <div className={`icon ${kpi.color}`}>
              <FontAwesomeIcon icon={kpi.icon} />
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default DashboardContent;
