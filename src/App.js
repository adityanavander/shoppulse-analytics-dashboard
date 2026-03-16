import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import KPIcards from "./components/KPIcards";
import Filters from "./components/Filters";
import ChurnPie from "./components/ChurnPie";
import RevenueBar from "./components/RevenueBar";
import RFMScatter from "./components/RFMScatter";
import TopCustomers from "./components/TopCustomers";
import Insights from "./components/Insights";

import RevenueTrend from "./components/RevenueTrend";
import Heatmap from "./components/Heatmap";
import CustomerTable from "./components/CustomerTable";
import ExportPDF from "./components/ExportPDF";

import { loadCustomerData } from "./utils/loadData";

import "./App.css";

function Dashboard({ data, segment, setSegment, risk, setRisk }) {
  return (
    <>
      {/* Export PDF Button */}
      <ExportPDF />

      {/* KPI Cards */}
      <KPIcards data={data} />

      {/* Filters */}
      <Filters
        segment={segment}
        setSegment={setSegment}
        risk={risk}
        setRisk={setRisk}
      />

      {/* Charts */}
      <div className="charts">
        <ChurnPie data={data} />
        <RevenueBar data={data} />
        <RFMScatter data={data} />
      </div>

      {/* Revenue Trend */}
      <RevenueTrend data={data} />

      {/* Segmentation Heatmap */}
      <Heatmap data={data} />

      {/* AI Insights */}
      <Insights data={data} />

      {/* Top Customers */}
      <TopCustomers data={data} />

      {/* Searchable Customer Table */}
      <CustomerTable data={data} />
    </>
  );
}

function Customers() {
  return (
    <div>
      <h2>Customers</h2>
      <p>Customer segmentation and data table.</p>
    </div>
  );
}

function Analytics() {
  return (
    <div>
      <h2>Analytics</h2>
      <p>Advanced analytics charts and insights.</p>
    </div>
  );
}

function Settings() {
  return (
    <div>
      <h2>Settings</h2>
      <p>Dashboard configuration options.</p>
    </div>
  );
}

function App() {

  const [data, setData] = useState([]);
  const [segment, setSegment] = useState("");
  const [risk, setRisk] = useState("");

  useEffect(() => {
    loadCustomerData(setData);
  }, []);

  const filtered = data.filter(
    (d) =>
      (segment ? d.value_segment === segment : true) &&
      (risk ? d.churn_risk === risk : true)
  );

  return (
    <div className="layout">

      {/* Sidebar now receives data */}
      <Sidebar data={data} />

      <div className="main">

        <h1>ShopPulse Analytics Dashboard</h1>

        <Routes>

          <Route
            path="/"
            element={
              <Dashboard
                data={filtered}
                segment={segment}
                setSegment={setSegment}
                risk={risk}
                setRisk={setRisk}
              />
            }
          />

          <Route path="/customers" element={<Customers />} />

          <Route path="/analytics" element={<Analytics />} />

          <Route path="/settings" element={<Settings />} />

        </Routes>

      </div>

    </div>
  );
}

export default App;