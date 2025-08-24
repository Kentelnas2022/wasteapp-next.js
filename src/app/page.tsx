"use client";

import { useState } from "react";
import Header from "./components/Header";
import NavigationTabs from "./components/NavigationTabs";
import Dashboard from "./components/Dashboard";
import Schedule from "./components/Schedule";
import Routes from "./components/Routes";
import SMS from "./components/SMS";
import Reports from "./components/Reports";
import Education from "./components/Education";
import Analytics from "./components/Analytics";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 min-h-screen">
      <Header />
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-4 py-8 space-y-8">
        {activeTab === "Dashboard" && <Dashboard />}
        {activeTab === "Schedule" && <Schedule />}
        {activeTab === "Routes" && <Routes />}
        {activeTab === "SMS Alerts" && <SMS />}
        {activeTab === "Reports" && <Reports />}
        {activeTab === "Education" && <Education />}
        {activeTab === "Analytics" && <Analytics />}
      </main>
    </div>
  );
}
