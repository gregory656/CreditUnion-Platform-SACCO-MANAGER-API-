import React from 'react';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/Navbar';
import DashboardContent from './components/DashboardContent';
import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <TopNavbar />
        <DashboardContent />
      </div>
    </div>
  );
}

export default App;
