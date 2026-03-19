"use client";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Side */}
      <div className="flex-1 flex flex-col justify-center px-10 py-16 border-r border-gray-100">
        <div className="max-w-md mx-auto w-full">
          {/* Brand + Sandbox Badge */}
          <div className="flex items-center gap-3 mb-10">
            <span className="text-sm font-semibold text-gray-700">2C Magic Onboard</span>
            <span className="bg-gray-900 text-white text-xs font-medium px-2.5 py-1 rounded-full tracking-wide">
              sandbox
            </span>
          </div>

          {/* Product Info */}
          <div className="space-y-2">
            <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">
              Macbook Air M5
            </p>
            <p className="text-4xl font-bold text-gray-900">THB 90,000.00</p>
          </div>

          {/* Decorative product image placeholder */}
          <div className="mt-10 w-full h-48 bg-gray-50 rounded-2xl flex items-center justify-center">
            <svg className="w-20 h-20 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex flex-col justify-center px-10 py-16">
        <div className="max-w-md mx-auto w-full space-y-8">

          {/* Contact Information */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Contact information</h2>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Payment Method */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Payment method</h2>
            <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200">
              {/* Card Option */}
              <label className="flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" className="w-4 h-4 text-blue-600 border-gray-300" />
                <div className="flex items-center gap-2 flex-1">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">Card</span>
                </div>
                <div className="flex items-center gap-1">
                  {/* VISA */}
                  <div className="bg-blue-700 text-white text-xs font-bold px-1.5 py-0.5 rounded italic">VISA</div>
                  {/* Mastercard */}
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 bg-red-500 rounded-full opacity-90"></div>
                    <div className="w-5 h-5 bg-yellow-400 rounded-full opacity-90"></div>
                  </div>
                </div>
              </label>

              {/* PromptPay Option */}
              <label className="flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" className="w-4 h-4 text-blue-600 border-gray-300" />
                <div className="flex items-center gap-2 flex-1">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8H2a1 1 0 00-1 1v8a1 1 0 001 1h3m10-10l4 4-4 4M6 7l-4 4 4 4" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">PromptPay</span>
                </div>
              </label>
            </div>
          </div>

          {/* Save Info Checkbox */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              className="mt-0.5 w-4 h-4 text-blue-600 border-gray-300 rounded"
            />
            <div>
              <p className="text-sm font-medium text-gray-700">Save my information for faster checkout</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Securely save your payment details for future purchases.
              </p>
            </div>
          </div>

          {/* Pay Button */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm">
            Pay
          </button>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400">
            Powered by{" "}
            <span className="font-semibold text-gray-500">2C2P</span>
            {" "}|{" "}
            <a href="#" className="hover:underline">Terms</a>
            {" "}|{" "}
            <a href="#" className="hover:underline">Privacy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
