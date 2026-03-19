"use client";

import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  LayoutDashboard,
  Link2,
  ShoppingCart,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Send,
  Star,
  Key,
  BookOpen,
  Lightbulb,
  ArrowRight,
  CreditCard,
  TrendingUp,
} from "lucide-react";

const chartData = [
  { name: "Thailand", value: 1836, percentage: 38, color: "#3b82f6" },
  { name: "Singapore", value: 1159, percentage: 24, color: "#8b5cf6" },
  { name: "Malaysia", value: 869, percentage: 18, color: "#f59e0b" },
  { name: "Indonesia", value: 580, percentage: 12, color: "#10b981" },
  { name: "Philippines", value: 388, percentage: 8, color: "#f43f5e" },
];

const TOTAL = 4832;

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: false },
  { icon: Link2, label: "Payment Links", active: false },
  { icon: ShoppingCart, label: "Checkout", active: false },
  { icon: CreditCard, label: "Transactions", active: false },
  { icon: TrendingUp, label: "Analytics", active: true },
  { icon: Settings, label: "Settings", active: false },
];

function Sidebar() {
  return (
    <div className="w-56 bg-white border-r border-gray-200 flex flex-col min-h-screen">
      <div className="px-4 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
            <Star className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-900 text-sm">Magic Onboard</span>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
              item.active
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            {item.label}
          </a>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white font-bold">
            T
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-900 truncate">Thanapong N.</p>
            <p className="text-xs text-gray-500 truncate">Merchant</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <h1 className="text-sm font-semibold text-gray-900">AI Analytics</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
          />
        </div>
        <button className="relative p-2 text-gray-500 hover:text-gray-700">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white font-bold">
            T
          </div>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </div>
      </div>
    </header>
  );
}

function RightPanel() {
  return (
    <div className="w-72 bg-white border-l border-gray-200 flex flex-col min-h-0 overflow-y-auto">
      {/* Recommendations */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-semibold text-gray-900">Recommendations</span>
        </div>
        <div className="space-y-2">
          {[
            "Enable recurring payments for higher retention",
            "Add local payment methods for Indonesia",
            "Optimize checkout flow for mobile users",
          ].map((rec, i) => (
            <div
              key={i}
              className="flex items-start gap-2 p-2.5 bg-amber-50 rounded-lg"
            >
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 flex-shrink-0" />
              <p className="text-xs text-gray-700">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* API Keys */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <Key className="w-4 h-4 text-blue-500" />
          <span className="text-sm font-semibold text-gray-900">API Keys</span>
        </div>
        <div className="space-y-2">
          <div className="p-2.5 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">Production Key</p>
            <p className="text-xs font-mono text-gray-700 truncate">pk_live_••••••••••••4829</p>
          </div>
          <div className="p-2.5 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">Test Key</p>
            <p className="text-xs font-mono text-gray-700 truncate">pk_test_••••••••••••1234</p>
          </div>
          <button className="w-full text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 mt-1">
            Manage API Keys <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Setup Guide */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-green-500" />
          <span className="text-sm font-semibold text-gray-900">Setup Guide</span>
        </div>
        <div className="space-y-2">
          {[
            { label: "Complete your profile", done: true },
            { label: "Set up bank account", done: true },
            { label: "Configure webhooks", done: false },
            { label: "Go live checklist", done: false },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step.done ? "bg-green-500" : "border-2 border-gray-300"
                }`}
              >
                {step.done && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <p className={`text-xs ${step.done ? "text-gray-500 line-through" : "text-gray-700"}`}>
                {step.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>2/4</span>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full">
            <div className="h-1.5 bg-green-500 rounded-full w-1/2" />
          </div>
        </div>
      </div>
    </div>
  );
}

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { percentage: number } }>;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm text-xs">
        <p className="font-medium text-gray-900">{payload[0].name}</p>
        <p className="text-gray-600">
          {payload[0].value.toLocaleString()} ({payload[0].payload.percentage}%)
        </p>
      </div>
    );
  }
  return null;
};

export default function AIResultPage() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <div className="flex flex-1 min-h-0">
          {/* Main chat area */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              {/* User message */}
              <div className="flex items-start gap-3 justify-end">
                <div className="max-w-md">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm">
                    Create pie chart of success payment by country
                  </div>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white font-bold flex-shrink-0">
                  T
                </div>
              </div>

              {/* AI message */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 max-w-2xl">
                  <p className="text-sm text-gray-600 mb-3">
                    Here&apos;s a breakdown of successful payments by country for the last 30 days.
                  </p>

                  {/* Chart card */}
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-gray-900">
                        Success Payments by Country
                      </h3>
                      <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600 cursor-pointer hover:bg-gray-50">
                        Last 30 days
                        <ChevronDown className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Donut chart */}
                      <div className="relative flex-shrink-0" style={{ width: 200, height: 200 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={chartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={90}
                              paddingAngle={2}
                              dataKey="value"
                            >
                              {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                        {/* Center label */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <p className="text-xl font-bold text-gray-900">
                            {TOTAL.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">Total</p>
                        </div>
                      </div>

                      {/* Legend */}
                      <div className="flex-1 space-y-2.5">
                        {chartData.map((item) => (
                          <div key={item.name} className="flex items-center gap-3">
                            <div
                              className="w-3 h-3 rounded-full flex-shrink-0"
                              style={{ backgroundColor: item.color }}
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-gray-700">
                                  {item.name}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {item.percentage}%
                                </span>
                              </div>
                              <div className="flex items-center justify-between mt-0.5">
                                <div className="flex-1 h-1 bg-gray-100 rounded-full mr-2">
                                  <div
                                    className="h-1 rounded-full"
                                    style={{
                                      width: `${item.percentage}%`,
                                      backgroundColor: item.color,
                                    }}
                                  />
                                </div>
                                <span className="text-xs text-gray-600 font-medium">
                                  {item.value.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Input bar */}
            <div className="border-t border-gray-200 bg-white px-6 py-4">
              <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a follow-up question..."
                  className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
                />
                <button
                  className="w-8 h-8 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors flex-shrink-0"
                  onClick={() => setInputValue("")}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <RightPanel />
        </div>
      </div>
    </div>
  );
}
