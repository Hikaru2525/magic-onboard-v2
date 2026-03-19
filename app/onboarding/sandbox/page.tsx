"use client";

import Link from "next/link";
import { useState } from "react";

const steps = [
  {
    number: 1,
    title: "Complete your setup",
    description: "Finish configuring your account settings and payment preferences.",
  },
  {
    number: 2,
    title: "Test your own preferred payment",
    description: "Run test transactions using your preferred payment methods in a safe environment.",
  },
  {
    number: 3,
    title: "Switch to live account",
    description: "Once you're confident, go live and start accepting real payments.",
  },
];

export default function SandboxOnboardingPage() {
  const [activeStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-gray-200 h-14 flex items-center px-4 gap-4 z-10">
        {/* Left: logo placeholder for sidebar spacing */}
        <div className="w-12" />

        {/* Magic Onboard dropdown */}
        <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 hover:text-gray-900">
          Magic Onboard
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Search */}
        <div className="flex-1 max-w-xs">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50"
            />
          </div>
        </div>

        <div className="flex-1" />

        {/* Icons */}
        <div className="flex items-center gap-3">
          <button className="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </button>
          <button className="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
          </button>

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
            T
          </div>

          {/* Setup guide button */}
          <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Setup guide
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Left Sidebar */}
        <aside className="w-14 bg-white border-r border-gray-200 flex flex-col items-center py-4 gap-6">
          {/* 2C logo */}
          <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center text-white text-xs font-extrabold">
            2C
          </div>

          <nav className="flex flex-col items-center gap-5 mt-2">
            {/* Home */}
            <button className="text-blue-600 hover:text-blue-700" title="Home">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </button>

            {/* List */}
            <button className="text-gray-400 hover:text-gray-600" title="Transactions">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
            </button>

            {/* Arrow */}
            <button className="text-gray-400 hover:text-gray-600" title="Payments">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
              </svg>
            </button>

            {/* User */}
            <button className="text-gray-400 hover:text-gray-600" title="Customers">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </button>

            {/* Chart */}
            <button className="text-gray-400 hover:text-gray-600" title="Reports">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </button>

            {/* More */}
            <button className="text-gray-400 hover:text-gray-600" title="More">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex">
          {/* Left content area */}
          <div className="flex-1 flex flex-col px-10 py-8 max-w-xl">
            {/* Progress bar */}
            <div className="flex items-center gap-1 mb-8 self-end">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 w-16 rounded-full transition-colors ${
                    s <= activeStep ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
              ))}
              <span className="ml-2 text-xs text-gray-500">{activeStep} of 3</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Get started in your sandbox.
            </h1>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              Your sandbox is a safe testing environment where you can experiment with payment configurations, run test transactions, and explore all features without affecting real data or money.
            </p>

            {/* Steps */}
            <div className="space-y-5">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    step.number === activeStep
                      ? "border-blue-200 bg-blue-50"
                      : "border-gray-100 bg-white"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step.number === activeStep
                        ? "bg-blue-600 text-white"
                        : step.number < activeStep
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step.number < activeStep ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${step.number === activeStep ? "text-blue-700" : "text-gray-700"}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel - browser mockup */}
          <div className="w-80 p-8 flex flex-col justify-center">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
              {/* Browser chrome */}
              <div className="bg-gray-100 px-3 py-2 flex items-center gap-1.5 border-b border-gray-200">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 mx-2 bg-white rounded px-2 py-0.5 text-xs text-gray-400 border border-gray-200">
                  sandbox.2c2p.com
                </div>
              </div>

              {/* Browser content */}
              <div className="bg-gray-800 text-white">
                {/* Sandbox header */}
                <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
                  <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">Sandbox</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-xs text-gray-400">Active</span>
                  </div>
                </div>

                {/* Sidebar mock */}
                <div className="flex">
                  <div className="w-10 bg-gray-900 py-4 flex flex-col items-center gap-4">
                    <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white text-xs font-bold">M</div>
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-4 h-4 rounded bg-gray-700" />
                    ))}
                  </div>
                  <div className="flex-1 p-3">
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-blue-600 bg-opacity-20 border border-blue-500 border-opacity-30 mb-2">
                      <div className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0" />
                      <span className="text-xs text-white font-medium">Magic Onboard</span>
                    </div>
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex items-center gap-2 px-2 py-1.5 mb-1">
                        <div className="w-3 h-3 rounded bg-gray-600" />
                        <div className={`h-2 bg-gray-600 rounded ${i % 2 === 0 ? "w-16" : "w-12"}`} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content area */}
                <div className="px-4 pb-4">
                  <div className="h-2 bg-gray-600 rounded w-3/4 mb-2" />
                  <div className="h-2 bg-gray-700 rounded w-1/2 mb-3" />
                  <div className="grid grid-cols-3 gap-2">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-gray-700 rounded p-2">
                        <div className="h-1.5 bg-gray-500 rounded mb-1" />
                        <div className="h-3 bg-gray-500 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 bg-white px-8 py-4 flex items-center justify-between">
        <Link href="/onboarding" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back
        </Link>
        <Link
          href="/dashboard"
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition flex items-center gap-2"
        >
          Go to sandbox
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
