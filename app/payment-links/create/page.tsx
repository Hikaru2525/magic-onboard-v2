"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const toggleOptions = [
  { label: "Collect customer names", badge: "New" },
  { label: "Collect business names", badge: "New" },
  { label: "Collect customer addresses", badge: null },
  {
    label: "Require customers to provide a phone number",
    badge: null,
    info: true,
  },
  { label: "Limit the number of payments", badge: null, info: true },
];

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`relative w-9 h-5 rounded-full transition-colors flex-shrink-0 ${
        on ? "bg-blue-600" : "bg-gray-200"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
          on ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function CreatePaymentLinkPage() {
  const [activeTab, setActiveTab] = useState<"payment" | "after">("payment");
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState("");
  const [productName, setProductName] = useState("");
  const router = useRouter();

  const formattedAmount = amount
    ? `฿${parseFloat(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : "฿0.00";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="text-gray-400 hover:text-gray-600 text-xl leading-none font-light"
          >
            &times;
          </Link>
          <h1 className="text-sm font-semibold text-gray-800">
            Create a payment link
          </h1>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
          Create link
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6 flex gap-6">
        {(["payment", "after"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab === "payment" ? "Payment page" : "After payment"}
          </button>
        ))}
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="w-96 bg-white border-r border-gray-200 flex flex-col overflow-y-auto flex-shrink-0">
          <div className="p-5 space-y-6">
            {/* Product Section */}
            <div>
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                Product
              </h2>

              {/* Search */}
              <div className="relative mb-3">
                <input
                  type="text"
                  placeholder="Find or add a test product..."
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                />
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              {/* Add new product */}
              <button className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:text-blue-700 mb-4">
                <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">
                  +
                </span>
                Add new product
              </button>

              {/* Product item */}
              <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    Macbook Air M5
                  </p>
                  <p className="text-xs text-gray-400">฿90,000.00 THB</p>
                </div>
                <button className="text-gray-300 hover:text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Amount Field */}
            <div>
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                Amount
              </h2>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">฿</span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg pl-7 pr-12 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">THB</span>
              </div>
            </div>

            {/* Options Section */}
            <div>
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                Options
              </h2>
              <div className="space-y-0 divide-y divide-gray-100">
                {toggleOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-sm text-gray-700 truncate">{opt.label}</span>
                      {opt.badge && (
                        <span className="text-xs bg-blue-100 text-blue-700 font-medium px-1.5 py-0.5 rounded-full flex-shrink-0">
                          {opt.badge}
                        </span>
                      )}
                      {opt.info && (
                        <button className="text-gray-300 hover:text-gray-500 flex-shrink-0">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                        </button>
                      )}
                    </div>
                    <Toggle />
                  </div>
                ))}
              </div>

              {/* Advanced options */}
              <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mt-2 font-medium">
                Advanced options
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel — Preview */}
        <div className="flex-1 flex flex-col items-center py-8 px-6 overflow-y-auto">
          <div className="w-full max-w-md">
            {/* Preview header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700">Preview</h2>
              <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-white">
                <button className="p-1.5 rounded text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </button>
                <button className="p-1.5 rounded bg-gray-100 text-gray-700">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Browser Chrome */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              {/* URL Bar */}
              <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-3 border-b border-gray-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex items-center bg-white rounded-md px-3 py-1 gap-2">
                  <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="text-xs text-gray-500 flex-1">pay.2c2p.com</span>
                  <button className="text-xs text-blue-600 font-medium hover:underline flex-shrink-0">
                    Use your domain
                  </button>
                </div>
              </div>

              {/* Checkout Preview Content (Thai UI) */}
              <div className="p-5 space-y-4 bg-white">
                {/* Sandbox badge */}
                <div className="flex items-center gap-2">
                  <span className="bg-gray-900 text-white text-xs font-medium px-2 py-0.5 rounded-full tracking-wide">
                    Sandbox
                  </span>
                </div>

                {/* Product */}
                <div>
                  <p className="text-gray-400" style={{fontSize:"20px"}}>{productName || "Product name"}</p>
                  <p className="text-2xl font-bold text-gray-900">{formattedAmount}</p>
                </div>

                {/* Section label */}
                <p className="text-xs font-semibold text-gray-600">Pay with card</p>

                {/* Email */}
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-400 focus:outline-none bg-gray-50"
                  readOnly
                />

                {/* Payment method (card selected) */}
                <div className="border border-blue-400 rounded-xl overflow-hidden divide-y divide-gray-100">
                  {/* Card selected */}
                  <div>
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-blue-50">
                      <div className="w-3 h-3 rounded-full border-2 border-blue-600 bg-white flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      </div>
                      <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <span className="text-xs font-medium text-gray-700 flex-1">Card</span>
                      <div className="bg-blue-700 text-white text-xs font-bold px-1 py-0.5 rounded italic" style={{fontSize:"9px"}}>VISA</div>
                    </div>
                    {/* Mini card form */}
                    <div className="px-3 py-3 space-y-2 bg-white">
                      <input
                        type="text"
                        placeholder="1234 1234 1234 1234"
                        maxLength={19}
                        className="w-full border border-gray-200 rounded-md px-2 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-400 placeholder-gray-300"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM / YY"
                          maxLength={7}
                          className="border border-gray-200 rounded-md px-2 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-400 placeholder-gray-300"
                        />
                        <input
                          type="text"
                          placeholder="CVC"
                          maxLength={4}
                          className="border border-gray-200 rounded-md px-2 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-400 placeholder-gray-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* PromptPay */}
                  <div className="flex items-center gap-2 px-3 py-2.5">
                    <div className="w-3 h-3 rounded-full border border-gray-300 flex-shrink-0" />
                    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01" />
                    </svg>
                    <span className="text-xs text-gray-500">PromptPay</span>
                  </div>
                </div>

                {/* Pay button */}
                <button
                  onClick={() => {
                    setLoading(true);
                    setTimeout(() => { setLoading(false); setShowSuccess(true); }, 1500);
                  }}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white text-xs font-semibold py-2.5 rounded-lg disabled:opacity-80"
                >
                  {loading ? (
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                  ) : "Pay"}
                </button>

                {/* Footer */}
                <p className="text-center text-xs text-gray-300">
                  Powered by{" "}
                  <span className="font-semibold text-gray-400">2C2P</span>
                  {" "}|{" "}Terms{" "}|{" "}Privacy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Approved Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <style>{`
            @keyframes scaleIn {
              0% { transform: scale(0); opacity: 0; }
              60% { transform: scale(1.15); }
              100% { transform: scale(1); opacity: 1; }
            }
            @keyframes drawCheck {
              0% { stroke-dashoffset: 30; }
              100% { stroke-dashoffset: 0; }
            }
            .circle-animate { animation: scaleIn 0.4s ease forwards; }
            .check-animate {
              stroke-dasharray: 30;
              stroke-dashoffset: 30;
              animation: drawCheck 0.4s ease 0.35s forwards;
            }
          `}</style>
          <div className="bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center gap-5 w-80">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center circle-animate">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path className="check-animate" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-center">
              <h2 className="text-lg font-bold text-gray-900">Payment approved</h2>
            </div>
            <button
              onClick={() => router.push("/dashboard")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
            >
              Go to dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
