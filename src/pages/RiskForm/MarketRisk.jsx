import React from 'react';

const MarketRisk = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Market Risk Details</h2>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Market Risk Assessment Form</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Asset Class</label>
            <select className="w-full p-2 border border-gray-300 rounded-md">
              <option value="">Select Asset Class</option>
              <option value="equity">Equity</option>
              <option value="fixed_income">Fixed Income</option>
              <option value="commodities">Commodities</option>
              <option value="currency">Currency</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Market Segment</label>
            <select className="w-full p-2 border border-gray-300 rounded-md">
              <option value="">Select Market Segment</option>
              <option value="domestic">Domestic</option>
              <option value="international">International</option>
              <option value="emerging">Emerging Markets</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Risk Factor</label>
            <select className="w-full p-2 border border-gray-300 rounded-md">
              <option value="">Select Risk Factor</option>
              <option value="interest_rate">Interest Rate Risk</option>
              <option value="equity_price">Equity Price Risk</option>
              <option value="fx">Foreign Exchange Risk</option>
              <option value="commodity_price">Commodity Price Risk</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Exposure Amount</label>
            <input 
              type="number" 
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter exposure amount"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Risk Description</label>
            <textarea 
              className="w-full p-2 border border-gray-300 rounded-md"
              rows="4"
              placeholder="Describe the market risk factors"
            ></textarea>
          </div>
        </div>
        <div className="mt-6">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Save Market Risk Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketRisk;