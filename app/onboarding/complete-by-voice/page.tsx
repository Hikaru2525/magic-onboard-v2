"use client";

import { useState } from "react";
import Link from "next/link";

const messages = [
  {
    role: "ai",
    text: "Hi! Welcome to 2C2P. I'll help you set up your live account. Let's start with some basic information about your business.",
  },
  {
    role: "ai",
    text: "What country is your business registered in?",
  },
  {
    role: "user",
    text: "Thailand.",
  },
  {
    role: "ai",
    text: "Great, Thailand. Now, what is your registered business name?",
  },
  {
    role: "user",
    text: "Magic Onboard Company Limited...",
    typing: true,
  },
];

export default function CompleteByVoicePage() {
  const [isListening] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
        {/* Exit button */}
        <Link
          href="/settings/switch-to-live"
          className="text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors font-medium"
        >
          Exit
        </Link>

        {/* Step indicator + progress pills */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium text-gray-700">
            Step 2 of 5 &mdash; Business Information
          </span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === 1
                    ? "w-6 bg-blue-600"
                    : i === 2
                    ? "w-6 bg-blue-600"
                    : "w-4 bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Listening indicator */}
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isListening ? "bg-green-500 animate-pulse" : "bg-gray-300"
            }`}
          />
          <span className="text-sm text-green-600 font-medium">Listening</span>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main Area */}
        <div className="flex-1 flex flex-col items-center justify-end pb-20 px-8">
          <div className="text-center space-y-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              2C2P ASSISTANT
            </p>
            <h1 className="text-2xl font-semibold text-gray-800 max-w-sm leading-snug">
              What is your registered business name?
            </h1>

            {/* Waveform animation */}
            <div className="flex items-center justify-center gap-1 h-12 mt-6">
              {[3, 6, 10, 8, 5, 12, 7, 4, 9, 6, 11, 5, 8, 3, 7].map(
                (h, i) => (
                  <div
                    key={i}
                    className="w-1 bg-blue-400 rounded-full opacity-80"
                    style={{
                      height: `${h * 3}px`,
                      animation: `pulse ${0.5 + i * 0.1}s ease-in-out infinite alternate`,
                    }}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Right Transcript Panel */}
        <aside className="w-96 bg-white border-l border-gray-200 flex flex-col flex-shrink-0">
          {/* Panel Header */}
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-800">Transcript</span>
            <div className="flex items-center gap-1.5 bg-green-50 text-green-600 text-xs font-medium px-2.5 py-1 rounded-full border border-green-200">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Live
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            {messages.map((msg, idx) => (
              <div key={idx}>
                {msg.role === "ai" ? (
                  <div className="flex items-start gap-3">
                    {/* AI Avatar */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                      ★
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 mb-1">AI Onboard</p>
                      <div className="bg-gray-50 rounded-xl rounded-tl-none px-4 py-3 text-sm text-gray-700 leading-relaxed max-w-xs">
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 justify-end">
                    <div>
                      <p className="text-xs font-semibold text-gray-400 mb-1 text-right">You</p>
                      <div
                        className={`bg-blue-600 rounded-xl rounded-tr-none px-4 py-3 text-sm text-white leading-relaxed max-w-xs ${
                          msg.typing ? "italic opacity-80" : ""
                        }`}
                      >
                        {msg.text}
                        {msg.typing && (
                          <span className="inline-flex gap-0.5 ml-1 translate-y-0.5">
                            <span className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                            <span className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                          </span>
                        )}
                      </div>
                    </div>
                    {/* User Avatar */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                      T
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom status + End session button */}
          <div className="px-5 py-4 border-t border-gray-100 space-y-3">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Microphone active — speak clearly
            </div>
            <Link
              href="/onboarding/confirm"
              className="block w-full text-center bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-sm font-semibold py-2.5 rounded-lg transition-colors"
            >
              End Voice Session
            </Link>
          </div>
        </aside>
      </div>

      <style jsx>{`
        @keyframes pulse {
          from { transform: scaleY(0.4); }
          to { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
