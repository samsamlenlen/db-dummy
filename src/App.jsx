import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import RiskForm from './pages/RiskForm/RiskForm.jsx';
import CreditRisk from './pages/RiskForm/CreditRisk.jsx';
import OperationalRisk from './pages/RiskForm/OperationalRisk.jsx';
import MarketRisk from './pages/RiskForm/MarketRisk.jsx';
import Report from './pages/Report/Report.jsx';
import Settings from './pages/Settings/Settings.jsx';

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 bg-gray-100 min-h-screen-with-navbar">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/risk-form" element={<RiskForm />} />
              <Route path="/risk-form/credit" element={<CreditRisk />} />
              <Route path="/risk-form/operational" element={<OperationalRisk />} />
              <Route path="/risk-form/market" element={<MarketRisk />} />
              <Route path="/report" element={<Report />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;