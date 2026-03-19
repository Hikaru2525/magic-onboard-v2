"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function SubmitPage() {
  const [sandboxBannerVisible, setSandboxBannerVisible] = useState(true);
  const [currentStep, setCurrentStep] = useState(3);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentStep(4);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-sm">
      {/* Top sandbox banner */}
      {sandboxBannerVisible && (
        <div className="bg-gray-900 text-white h-10 flex items-center px-4 gap-4 text-xs">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className="font-semibold">Sandbox</span>
            <span className="w-4 h-4 rounded-full border border-gray-500 flex items-center justify-center text-gray-400 text-xs cursor-help">i</span>
          </div>
          <div className="flex-1 text-center text-gray-300">
            You're in sandbox mode. All transactions are simulated and no real money is involved.
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/settings/switch-to-live"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded transition"
            >
              Switch to live account
            </Link>
            <button onClick={() => setSandboxBannerVisible(false)} className="text-gray-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Second nav bar */}
      <header className="bg-white border-b border-gray-200 h-12 flex items-center px-4 gap-4">
        <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 hover:text-gray-900 ml-14">
          Magic Onboard sandbox
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div className="flex-1 max-w-sm">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50"
            />
          </div>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-3">
          <button className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </button>
          <button className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            T
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-56 bg-white border-r border-gray-200 flex flex-col py-4 flex-shrink-0">
          <div className="px-3 mb-4">
            <div className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                M
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">Magic Onboard sandbox</p>
                <p className="text-xs text-gray-400 truncate">Magic Onboard</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-2">
            {[
              { label: "Home", active: false, icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              )},
              { label: "Balances", active: false, icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )},
              { label: "Transactions", active: false, icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
              )},
              { label: "Customers", active: false, icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              )},
              { label: "Product catalog", active: false, icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
              )},
            ].map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium mb-0.5 transition-colors ${
                  item.active
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}

            <div className="mt-4 mb-1">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider px-2 mb-1">Products</p>
            </div>
            {[
              { label: "Payments", href: "/payment-links/create" },
              { label: "Billing", href: "#" },
              { label: "Reporting", href: "#" },
              { label: "More", href: "#" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-0.5 transition-colors"
              >
                <div className="w-4 h-4 rounded bg-gray-200" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-2 pt-2 border-t border-gray-100">
            <button className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
              Developers
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-auto">
          {/* Stepper Header */}
          <div className="bg-white border-b border-gray-200 py-8 px-8">
            <div className="flex items-center justify-center max-w-2xl mx-auto">
              {/* Step 1 - Apply (completed) */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-blue-600 mt-2">Apply</span>
              </div>

              {/* Line */}
              <div className="flex-1 h-0.5 bg-blue-600 mx-3 -mt-5" />

              {/* Step 2 - Verify (completed) */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-blue-600 mt-2">Verify</span>
              </div>

              {/* Line */}
              <div className="flex-1 h-0.5 bg-blue-600 mx-3 -mt-5" />

              {/* Step 3 - Smart Review */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep > 3 ? "bg-blue-600" : "bg-blue-600"}`}>
                  {currentStep > 3 ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span className="text-white font-bold text-sm">3</span>
                  )}
                </div>
                <span className="text-xs font-semibold text-blue-600 mt-2">Smart Review</span>
              </div>

              {/* Line */}
              <div className={`flex-1 h-0.5 mx-3 -mt-5 transition-colors duration-500 ${currentStep >= 4 ? "bg-blue-600" : "bg-gray-300"}`} />

              {/* Step 4 - Go-live */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 ${currentStep >= 4 ? "bg-blue-600" : "border-2 border-gray-300"}`}>
                  {currentStep >= 4 ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span className="text-gray-400 font-bold text-sm">4</span>
                  )}
                </div>
                <span className={`text-xs font-medium mt-2 transition-colors duration-500 ${currentStep >= 4 ? "font-semibold text-blue-600" : "text-gray-400"}`}>Go-live</span>
              </div>
            </div>
          </div>

          {/* Processing message */}
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              {currentStep === 3 ? (
                <>
                  <div className="mx-auto mb-6 w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Your request is being processed</h1>
                  <div className="text-gray-500 text-lg font-bold space-y-2">
                    <p>We are reviewing your submission.</p>
                    <p>This may take a few moments.</p>
                    <p>You will be notified once the process is complete.</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-green-500 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Your request has been approved!</h1>
                  <div className="text-gray-500 text-lg font-bold space-y-2">
                    <p>Your account is now ready to go live.</p>
                    <p>You can start accepting real payments.</p>
                    <p>Head to your dashboard to get started.</p>
                  </div>
                </>
              )}
              <button
                onClick={() => router.push("/dashboard")}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
