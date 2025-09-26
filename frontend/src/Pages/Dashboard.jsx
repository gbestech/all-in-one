import React, { useState, useEffect } from "react";
import axios from "axios";

const DashboardPage = () => {
  const [summary, setSummary] = useState({
    products: 0,
    customers: 0,
    sales: 0,
    reports: 0,
  });
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const fetchSummary = async () => {
    try {
      let url = "http://127.0.0.1:8000/api/dashboard/summary/";
      if (start || end) {
        url += `?start=${start}&end=${end}`;
      }
      const response = await axios.get(url);
      setSummary(response.data);
    } catch (error) {
      console.error("Failed to fetch dashboard summary", error);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchSummary();
  };

  return (
    <div className="lg:ml-64 p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Date Filter */}
      <form
        onSubmit={handleFilter}
        className="flex flex-wrap gap-4 items-center mb-6"
      >
        <div>
          <label className="block mb-1">Start Date</label>
          <input
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block mb-1">End Date</label>
          <input
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Filter
        </button>
      </form>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-4 shadow rounded-lg">
          <h2 className="text-lg font-semibold">Products</h2>
          <p className="text-2xl">{summary.products}</p>
        </div>
        <div className="bg-white p-4 shadow rounded-lg">
          <h2 className="text-lg font-semibold">Customers</h2>
          <p className="text-2xl">{summary.customers}</p>
        </div>
        <div className="bg-white p-4 shadow rounded-lg">
          <h2 className="text-lg font-semibold">Sales</h2>
          <p className="text-2xl">{summary.sales}</p>
        </div>
        <div className="bg-white p-4 shadow rounded-lg">
          <h2 className="text-lg font-semibold">Reports</h2>
          <p className="text-2xl">{summary.reports}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
