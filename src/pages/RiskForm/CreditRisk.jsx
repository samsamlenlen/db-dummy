import React, { useState } from 'react';

const CreditRisk = () => {
  const [formData, setFormData] = useState({
    debiturName: '',
    score: '',
    likelihood: '',
    impact: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for the table
  const [riskData, setRiskData] = useState([
    { id: 1, debitur: 'PT Maju', score: 85, impact: 'High', likelihood: 'Medium' },
    { id: 2, debitur: 'CV Aman', score: 60, impact: 'Medium', likelihood: 'Low' },
    { id: 3, debitur: 'PD Sejahtera', score: 75, impact: 'Medium', likelihood: 'High' },
    { id: 4, debitur: 'UD Berkah', score: 90, impact: 'Low', likelihood: 'Low' },
    { id: 5, debitur: 'PT Jaya Abadi', score: 70, impact: 'High', likelihood: 'Medium' }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add new entry to the table
    const newEntry = {
      id: riskData.length + 1,
      debitur: formData.debiturName,
      score: parseInt(formData.score) || 0,
      impact: formData.impact,
      likelihood: formData.likelihood
    };
    
    setRiskData(prev => [...prev, newEntry]);
    
    // Reset form
    setFormData({
      debiturName: '',
      score: '',
      likelihood: '',
      impact: ''
    });
  };

  const filteredData = riskData.filter(item => 
    item.debitur.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.score.toString().includes(searchTerm)
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Credit Risk Assessment</h1>
      
      {/* Risk Assessment Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Risk Assessment Form</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Debitur Name</label>
            <input
              type="text"
              name="debiturName"
              value={formData.debiturName}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter debitur name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Score</label>
            <input
              type="number"
              name="score"
              value={formData.score}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter score"
              min="0"
              max="100"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Likelihood</label>
            <select
              name="likelihood"
              value={formData.likelihood}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select Likelihood</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Impact</label>
            <select
              name="impact"
              value={formData.impact}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select Impact</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="md:col-span-4">
            <button 
              type="submit" 
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
      
      {/* Search and Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">🔍 Search</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Search by debitur name or score"
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Debitur</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Impact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Likelihood</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item, index) => (
                <tr key={item.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.debitur}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.score}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${item.impact === 'High' ? 'bg-red-100 text-red-800' : 
                        item.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'}`}>
                      {item.impact}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${item.likelihood === 'High' ? 'bg-red-100 text-red-800' : 
                        item.likelihood === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'}`}>
                      {item.likelihood}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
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
  );
};

export default CreditRisk;