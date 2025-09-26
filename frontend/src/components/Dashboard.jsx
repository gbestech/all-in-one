import React from "react";
import CustomersCard from "./widgets/CustomersCard";
import ProductsCard from "./widgets/ProductsCard";
import SalesCard from "./widgets/SalesCard";
import ReportsCard from "./widgets/ReportsCard";

const Dashboard = () => {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"></div>
    </div>
  );
};

export default Dashboard;
