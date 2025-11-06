import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RiskForm = () => {
  const [activeTab, setActiveTab] = useState('credit');

  // State for credit risk form
  const [creditFormData, setCreditFormData] = useState({
    borrowerName: '',
    creditScore: '',
    loanAmount: '',
    interestRate: ''
  });

  // State for credit risk data table
  const [creditRiskData, setCreditRiskData] = useState([
    { id: 1, borrowerName: 'John Smith', creditScore: 750, loanAmount: 50000, interestRate: 3.5 },
    { id: 2, borrowerName: 'ABC Corporation', creditScore: 800, loanAmount: 1000000, interestRate: 4.2 }
  ]);

  // State for search term
  const [searchTerm, setSearchTerm] = useState('');

  // Handle credit form input changes
  const handleCreditFormChange = (e) => {
    const { name, value } = e.target;
    setCreditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle credit form submission
  const handleCreditFormSubmit = (e) => {
    e.preventDefault();
    const newEntry = {
      id: creditRiskData.length + 1,
      ...creditFormData,
      creditScore: parseInt(creditFormData.creditScore) || 0,
      loanAmount: parseInt(creditFormData.loanAmount) || 0,
      interestRate: parseFloat(creditFormData.interestRate) || 0
    };

    setCreditRiskData(prev => [...prev, newEntry]);

    // Reset form
    setCreditFormData({
      borrowerName: '',
      creditScore: '',
      loanAmount: '',
      interestRate: ''
    });
  };

  // Filter data based on search term
  const filteredCreditData = creditRiskData.filter(item =>
    item.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.creditScore.toString().includes(searchTerm) ||
    item.loanAmount.toString().includes(searchTerm)
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Risk Form</h1>

      <div className="mb-6 border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('credit')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'credit'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Credit Risk
          </button>
          <button
            onClick={() => setActiveTab('operational')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'operational'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Operational Risk
          </button>
          <button
            onClick={() => setActiveTab('market')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'market'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Market Risk
          </button>
        </nav>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        {activeTab === 'credit' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Credit Risk Assessment</h2>
            <p className="text-gray-600 mb-4">Fill in the credit risk assessment form below:</p>

            {/* Credit Risk Form */}
            <form onSubmit={handleCreditFormSubmit} className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Borrower Name</label>
                <input
                  type="text"
                  name="borrowerName"
                  value={creditFormData.borrowerName}
                  onChange={handleCreditFormChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter borrower name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Credit Score</label>
                <input
                  type="number"
                  name="creditScore"
                  value={creditFormData.creditScore}
                  onChange={handleCreditFormChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter credit score"
                  min="0"
                  max="850"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
                <input
                  type="number"
                  name="loanAmount"
                  value={creditFormData.loanAmount}
                  onChange={handleCreditFormChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter loan amount"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
                <input
                  type="number"
                  name="interestRate"
                  value={creditFormData.interestRate}
                  onChange={handleCreditFormChange}
                  step="0.01"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter interest rate"
                  min="0"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Submit Credit Risk Assessment
              </button>
            </form>

            {/* Search and Table */}
            <div className="mt-8">
              <div className="mb-4">
                <label className="block font-medium text-gray-700 mb-5 text-2xl">🔍 Search</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-60 p-2 border border-gray-300 rounded-md mb-9"
                  placeholder="Search"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrower Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credit Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest Rate</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCreditData.map((item, index) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.borrowerName}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.creditScore}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.loanAmount.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.interestRate}%</td>
                      </tr>
                    ))}
                    {filteredCreditData.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                          No data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'operational' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Operational Risk Assessment</h2>
            <p className="text-gray-600 mb-4">Fill in the operational risk assessment form below:</p>
            {/* Operational risk form fields would go here */}
            <div className="text-center py-8">
              <p className="text-gray-500">Operational risk form content goes here</p>
            </div>
          </div>
        )}

        {activeTab === 'market' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Market Risk Assessment</h2>
            <p className="text-gray-600 mb-4">Fill in the market risk assessment form below:</p>
            {/* Market risk form fields would go here */}
            <div className="text-center py-8">
              <p className="text-gray-500">Market risk form content goes here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskForm;