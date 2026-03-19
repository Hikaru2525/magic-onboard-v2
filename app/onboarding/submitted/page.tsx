"use client";

import Link from "next/link";
import {
  Bell,
  Search,
  ChevronDown,
  Home,
  CreditCard,
  FileText,
  Settings,
  HelpCircle,
  CheckCircle,
} from "lucide-react";

const miniSidebarIcons = [
  { icon: Home, label: "Home" },
  { icon: CreditCard, label: "Payments" },
  { icon: FileText, label: "Documents" },
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
];

function TopNavbar() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">M</span>
        </div>
        <span className="font-bold text-gray-900 text-sm">Magic Onboard</span>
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
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white font-bold">
            T
          </div>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </div>
        <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 font-medium">
          Setup guide
        </button>
      </div>
    </header>
  );
}

function MiniSidebar() {
  return (
    <div className="w-14 bg-white border-r border-gray-200 flex flex-col items-center py-4 gap-5 flex-shrink-0">
      {miniSidebarIcons.map((item) => (
        <button
          key={item.label}
          title={item.label}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <item.icon className="w-5 h-5" />
        </button>
      ))}
    </div>
  );
}

export default function SubmittedPage() {
  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans">
      <TopNavbar />

      <div className="flex flex-1 min-h-0">
        <MiniSidebar />

        {/* Centered success content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10 max-w-md w-full flex flex-col items-center text-center">
            {/* Green checkmark circle */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-11 h-11 text-green-500" />
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-gray-900 mb-3">
              Application Submitted
            </h1>

            {/* Description */}
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-sm">
              We have received your application. You will receive your confirmation
              notification once the verification process is completed.
            </p>

            {/* Divider */}
            <div className="w-full border-t border-gray-100 mb-6" />

            {/* Application ID */}
            <div className="w-full bg-gray-50 rounded-xl border border-gray-200 px-5 py-4 mb-7">
              <p className="text-xs text-gray-500 mb-1.5">Application ID</p>
              <p className="text-lg font-bold text-gray-900 tracking-wide font-mono">
                APP-2026-0317-4829
              </p>
            </div>

            {/* Go to Dashboard button */}
            <Link
              href="/dashboard"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-xl transition-colors text-center block"
            >
              Go to Dashboard
            </Link>

            {/* Small note */}
            <p className="text-xs text-gray-400 mt-4">
              You can also check your application status in your dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
