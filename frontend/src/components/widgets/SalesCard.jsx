import React from "react";

const SalesCard = () => {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-bold text-gray-700">Sales</h2>
      <p className="text-2xl font-semibold mt-2">₦450,000</p>
      <p className="text-sm text-gray-500">This month’s sales revenue</p>
    </div>
  );
};

export default SalesCard;
