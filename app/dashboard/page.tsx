"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// Simple sparkline SVG
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 32;
  const step = width / (data.length - 1);

  const points = data
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#grad-${color})`} />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const paymentsData = [820, 932, 901, 934, 1058, 1100, 1247];
const grossData = [210000, 225000, 240000, 238000, 260000, 272000, 284530];
const netData = [200000, 214000, 228000, 226000, 247000, 259000, 271104];

const quickFilters = [
  "Sales volume past 7 days",
  "Top payment methods this month",
  "Transaction success rate",
  "Compare revenue vs last month",
];

type AiMessage = {
  role: "user" | "ai";
  text: string;
  chart?: "bar" | "pie" | "line" | "progress";
  data?: Record<string, unknown>[];
};

const mockResponses: Record<string, { text: string; chart: "bar" | "pie" | "line" | "progress"; data: Record<string, unknown>[] }> = {
  "sales volume past 7 days": {
    text: "Here's your sales volume for the past 7 days. Total revenue reached ฿284,530 with a 12.3% increase compared to the previous period.",
    chart: "bar",
    data: [
      { day: "Mon", amount: 32500 },
      { day: "Tue", amount: 41200 },
      { day: "Wed", amount: 38900 },
      { day: "Thu", amount: 45600 },
      { day: "Fri", amount: 52300 },
      { day: "Sat", amount: 39800 },
      { day: "Sun", amount: 34230 },
    ],
  },
  "top payment methods this month": {
    text: "Credit/Debit Cards remain your top payment method at 58%, followed by PromptPay at 27%. Mobile banking accounts for 10% and others 5%.",
    chart: "pie",
    data: [
      { method: "Credit/Debit Card", value: 58, color: "#3B82F6" },
      { method: "PromptPay", value: 27, color: "#10B981" },
      { method: "Mobile Banking", value: 10, color: "#F59E0B" },
      { method: "Others", value: 5, color: "#6366F1" },
    ],
  },
  "transaction success rate": {
    text: "Your overall transaction success rate is 96.4%. Card payments have a 94.2% success rate while PromptPay leads at 99.1%.",
    chart: "progress",
    data: [
      { label: "Overall", value: 96.4, color: "#10B981" },
      { label: "Credit/Debit Card", value: 94.2, color: "#3B82F6" },
      { label: "PromptPay", value: 99.1, color: "#10B981" },
      { label: "Mobile Banking", value: 97.8, color: "#F59E0B" },
    ],
  },
  "compare revenue vs last month": {
    text: "This month's revenue is ฿1,284,530, up 18.7% from last month's ฿1,082,100. Strong growth driven by new merchant onboarding.",
    chart: "line",
    data: [
      { week: "Week 1", thisMonth: 280000, lastMonth: 240000 },
      { week: "Week 2", thisMonth: 320000, lastMonth: 275000 },
      { week: "Week 3", thisMonth: 350000, lastMonth: 290000 },
      { week: "Week 4", thisMonth: 334530, lastMonth: 277100 },
    ],
  },
};

function BarChart({ data }: { data: Record<string, unknown>[] }) {
  const max = Math.max(...data.map((d) => d.amount as number));
  return (
    <div className="flex items-end gap-3 h-48 px-2 pt-4 pb-2">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-xs text-gray-500 font-medium">฿{((d.amount as number) / 1000).toFixed(1)}k</span>
          <div
            className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-md transition-all duration-700 ease-out"
            style={{ height: `${((d.amount as number) / max) * 140}px` }}
          />
          <span className="text-xs text-gray-400">{d.day as string}</span>
        </div>
      ))}
    </div>
  );
}

function PieChart({ data }: { data: Record<string, unknown>[] }) {
  let cumulative = 0;
  const total = data.reduce((s, d) => s + (d.value as number), 0);
  const radius = 70;
  const cx = 80;
  const cy = 80;

  return (
    <div className="flex items-center gap-6 py-4">
      <svg width="160" height="160" viewBox="0 0 160 160">
        {data.map((d, i) => {
          const value = d.value as number;
          const startAngle = (cumulative / total) * 360 - 90;
          cumulative += value;
          const endAngle = (cumulative / total) * 360 - 90;
          const largeArc = endAngle - startAngle > 180 ? 1 : 0;
          const x1 = cx + radius * Math.cos((startAngle * Math.PI) / 180);
          const y1 = cy + radius * Math.sin((startAngle * Math.PI) / 180);
          const x2 = cx + radius * Math.cos((endAngle * Math.PI) / 180);
          const y2 = cy + radius * Math.sin((endAngle * Math.PI) / 180);
          return (
            <path
              key={i}
              d={`M${cx},${cy} L${x1},${y1} A${radius},${radius} 0 ${largeArc} 1 ${x2},${y2} Z`}
              fill={d.color as string}
              stroke="white"
              strokeWidth="2"
            />
          );
        })}
        <circle cx={cx} cy={cy} r="35" fill="white" />
        <text x={cx} y={cy - 4} textAnchor="middle" className="text-lg font-bold fill-gray-800">{total}%</text>
        <text x={cx} y={cy + 12} textAnchor="middle" className="text-xs fill-gray-400">Total</text>
      </svg>
      <div className="space-y-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: d.color as string }} />
            <span className="text-xs text-gray-600">{d.method as string}</span>
            <span className="text-xs font-bold text-gray-800">{d.value as number}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LineChart({ data }: { data: Record<string, unknown>[] }) {
  const allValues = data.flatMap((d) => [d.thisMonth as number, d.lastMonth as number]);
  const max = Math.max(...allValues);
  const min = Math.min(...allValues);
  const range = max - min || 1;
  const w = 400;
  const h = 150;
  const step = w / (data.length - 1);

  const toPoints = (key: string) =>
    data.map((d, i) => `${i * step},${h - ((((d[key] as number) - min) / range) * (h - 20) + 10)}`).join(" ");

  return (
    <div className="py-4 px-2">
      <svg width="100%" viewBox={`0 0 ${w} ${h + 30}`} className="overflow-visible">
        <polyline points={toPoints("lastMonth")} fill="none" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round" />
        <polyline points={toPoints("thisMonth")} fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={i * step} cy={h - ((((d.thisMonth as number) - min) / range) * (h - 20) + 10)} r="4" fill="#3B82F6" stroke="white" strokeWidth="2" />
            <circle cx={i * step} cy={h - ((((d.lastMonth as number) - min) / range) * (h - 20) + 10)} r="3" fill="#D1D5DB" stroke="white" strokeWidth="2" />
            <text x={i * step} y={h + 20} textAnchor="middle" className="text-xs fill-gray-400">{d.week as string}</text>
          </g>
        ))}
      </svg>
      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-1.5"><div className="w-3 h-0.5 bg-blue-500 rounded" /><span className="text-xs text-gray-500">This month</span></div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-0.5 bg-gray-300 rounded border-dashed" /><span className="text-xs text-gray-500">Last month</span></div>
      </div>
    </div>
  );
}

function ProgressBars({ data }: { data: Record<string, unknown>[] }) {
  return (
    <div className="space-y-4 py-4">
      {data.map((d, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-gray-700 font-medium">{d.label as string}</span>
            <span className="text-sm font-bold" style={{ color: d.color as string }}>{d.value as number}%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${d.value as number}%`, backgroundColor: d.color as string }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const [query, setQuery] = useState("");
  const [showRecommendations, setShowRecommendations] = useState(true);
  const [sandboxBannerVisible, setSandboxBannerVisible] = useState(true);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [tooltipStep, setTooltipStep] = useState<number>(0); // 0 = hidden, 1 = credential, 2 = api keys, 3 = payments
  const credentialRef = useRef<HTMLDivElement>(null);
  const apiKeysRef = useRef<HTMLDivElement>(null);
  const paymentsRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (searchParams.get("login") === "google") {
      setTooltipStep(1);
    }
  }, [searchParams]);

  const handleTooltipNext = () => {
    if (tooltipStep === 1) {
      setTooltipStep(2);
      apiKeysRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (tooltipStep === 2) {
      setTooltipStep(3);
    } else if (tooltipStep === 3) {
      setTooltipStep(0);
      router.push("/payment-links/create");
    }
  };

  const handleTooltipSkip = () => {
    setTooltipStep(0);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiMessages, isThinking]);

  const handleAskAI = (q?: string) => {
    const question = q || query;
    if (!question.trim()) return;

    const userMsg: AiMessage = { role: "user", text: question };
    setAiMessages((prev) => [...prev, userMsg]);
    setQuery("");
    setIsThinking(true);

    setTimeout(() => {
      const key = question.toLowerCase().trim();
      const matched = Object.entries(mockResponses).find(([k]) => key.includes(k));

      if (matched) {
        const [, resp] = matched;
        setAiMessages((prev) => [...prev, { role: "ai", text: resp.text, chart: resp.chart, data: resp.data }]);
      } else {
        // Generic response with random bar chart
        setAiMessages((prev) => [
          ...prev,
          {
            role: "ai",
            text: `Based on your query "${question}", here's what I found. Your payment platform is performing well with steady growth across all channels.`,
            chart: "bar",
            data: [
              { day: "Mon", amount: Math.floor(Math.random() * 30000 + 20000) },
              { day: "Tue", amount: Math.floor(Math.random() * 30000 + 20000) },
              { day: "Wed", amount: Math.floor(Math.random() * 30000 + 20000) },
              { day: "Thu", amount: Math.floor(Math.random() * 30000 + 20000) },
              { day: "Fri", amount: Math.floor(Math.random() * 30000 + 20000) },
              { day: "Sat", amount: Math.floor(Math.random() * 30000 + 20000) },
              { day: "Sun", amount: Math.floor(Math.random() * 30000 + 20000) },
            ],
          },
        ]);
      }
      setIsThinking(false);
    }, 1500);
  };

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
        {/* Company selector */}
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
          {/* Company info */}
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

          {/* Main nav */}
          <nav className="flex-1 px-2">
            {[
              { label: "Home", active: true, icon: (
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

            {/* Products section */}
            <div className="mt-4 mb-1">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider px-2 mb-1">Products</p>
            </div>
            <Link
              ref={paymentsRef}
              href="/payment-links/create"
              className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium mb-0.5 transition-colors ${
                tooltipStep === 3
                  ? "relative z-50 bg-white text-blue-700 ring-2 ring-blue-500"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
              onClick={(e) => { if (tooltipStep === 3) e.preventDefault(); }}
            >
              <div className="w-4 h-4 rounded bg-gray-200" />
              Payments
            </Link>
            {[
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

          {/* Bottom */}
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
        <main className="flex-1 overflow-hidden flex">
          {/* Center content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Fixed header */}
            <div className="flex-shrink-0 px-8 pt-6 pb-3">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Intelligent Dashboard
              </h1>
              <p className="text-gray-500 text-sm">
                Ask anything about your payments, transactions, and business performance.
              </p>
            </div>

            {/* Scrollable area: chat messages */}
            <div className="overflow-auto px-8 py-4">
              {aiMessages.length > 0 && (
                <div className="mb-6 space-y-4">
                  {aiMessages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      {msg.role === "ai" && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs flex-shrink-0 mr-3 mt-1">
                          AI
                        </div>
                      )}
                      <div className={`max-w-xl ${msg.role === "user" ? "bg-blue-600 text-white rounded-2xl rounded-tr-none px-4 py-3" : "bg-white border border-gray-200 rounded-2xl rounded-tl-none px-5 py-4 shadow-sm"}`}>
                        <p className={`text-sm leading-relaxed ${msg.role === "user" ? "text-white" : "text-gray-700"}`}>{msg.text}</p>
                        {msg.chart === "bar" && msg.data && <BarChart data={msg.data} />}
                        {msg.chart === "pie" && msg.data && <PieChart data={msg.data} />}
                        {msg.chart === "line" && msg.data && <LineChart data={msg.data} />}
                        {msg.chart === "progress" && msg.data && <ProgressBars data={msg.data} />}
                      </div>
                    </div>
                  ))}
                  {isThinking && (
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs flex-shrink-0 mr-3 mt-1">
                        AI
                      </div>
                      <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-5 py-4 shadow-sm">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                          <span className="text-xs text-gray-400 ml-2">Analyzing your data...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
              )}
            </div>

            {/* Pinned bottom: input + quick filters + overview */}
            <div className="flex-shrink-0 px-8 pt-4 pb-2 bg-gray-50 border-t border-gray-200">
              <form
                onSubmit={(e) => { e.preventDefault(); handleAskAI(); }}
                className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2.5 shadow-sm mb-2"
              >
                <button type="button" className="flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md px-2 py-1 flex-shrink-0 hover:bg-gray-200 transition">
                  All data
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about your payments data..."
                  className="flex-1 text-sm text-gray-700 placeholder-gray-400 focus:outline-none bg-transparent"
                />
                <button type="submit" className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </form>
              <div className="flex flex-wrap gap-2 mb-4">
                {quickFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => handleAskAI(filter)}
                    className="text-xs text-gray-600 bg-white border border-gray-200 rounded-full px-3 py-1.5 hover:bg-gray-50 hover:border-blue-300 hover:text-blue-600 transition"
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Your overview */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold text-gray-900">Your overview</h2>
                  <div className="flex items-center gap-2">
                    <button className="text-xs text-gray-500 bg-white border border-gray-200 rounded-md px-2.5 py-1.5 hover:bg-gray-50 transition flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      Last 7 days
                    </button>
                    <div className="flex bg-white border border-gray-200 rounded-md overflow-hidden text-xs">
                      <button className="px-3 py-1.5 bg-blue-600 text-white font-medium">Daily</button>
                      <button className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition">Weekly</button>
                      <button className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition">Monthly</button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pb-2">
                  {[
                    { label: "Payments", value: "1,247", change: "+12.3%", data: paymentsData, color: "#3B82F6", positive: true },
                    { label: "Gross volume", value: "฿284,530", change: "+8.7%", data: grossData, color: "#10B981", positive: true },
                    { label: "Net volume", value: "฿271,104", change: "+7.2%", data: netData, color: "#6366F1", positive: true },
                  ].map((card) => (
                    <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">{card.label}</p>
                          <p className="text-xl font-bold text-gray-900">{card.value}</p>
                        </div>
                        <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${card.positive ? "text-green-700 bg-green-50" : "text-red-700 bg-red-50"}`}>
                          {card.change}
                        </span>
                      </div>
                      <Sparkline data={card.data} color={card.color} />
                      <p className="text-xs text-gray-400 mt-2">vs. previous period</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right panel */}
          {showRecommendations && (
            <aside className="w-72 bg-white border-l border-gray-200 flex flex-col flex-shrink-0 overflow-auto">
              {/* Recommendations */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900">Recommendations</h3>
                  <button onClick={() => setShowRecommendations(false)} className="text-gray-400 hover:text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-2.5 p-2.5 bg-blue-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#3B82F6" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-800 mb-1">Enable 3DS authentication for higher success rates</p>
                      <Link href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">Learn more →</Link>
                    </div>
                  </div>
                  <div className="flex gap-2.5 p-2.5 bg-yellow-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#D97706" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-800 mb-1">Add a backup payment method to reduce decline rates</p>
                      <Link href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">Configure now →</Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Your Credential */}
              <div ref={credentialRef} className={`p-4 border-b border-gray-100 relative ${tooltipStep === 1 ? "z-50 bg-white rounded-lg" : ""}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900">Your credential</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Merchant ID</p>
                    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1.5">
                      <code className="text-xs text-gray-600 flex-1 truncate">MCH_2C2P_SANDBOX_001</code>
                      <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Sandbox URL</p>
                    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1.5">
                      <code className="text-xs text-gray-600 flex-1 truncate">https://sandbox.2c2p.com/api/v1</code>
                      <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Callback URL</p>
                    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1.5">
                      <code className="text-xs text-gray-600 flex-1 truncate">https://your-domain.com/callback</code>
                      <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* API Keys */}
              <div ref={apiKeysRef} className={`p-4 border-b border-gray-100 relative ${tooltipStep === 2 ? "z-50 bg-white rounded-lg" : ""}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900">API keys</h3>
                  <Link href="#" className="text-xs text-blue-600 hover:text-blue-700">View docs</Link>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Publishable key</p>
                    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1.5">
                      <code className="text-xs text-gray-600 flex-1 truncate">pk_test_51TBCv3Qw...</code>
                      <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Secret key</p>
                    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1.5">
                      <code className="text-xs text-gray-600 flex-1 truncate">sk_test_51TBCv3Qw...</code>
                      <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Setup guide */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900">Setup guide</h3>
                  <div className="flex items-center gap-1">
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Complete setup CTA */}
                <div className="bg-blue-50 rounded-lg p-3 mb-3">
                  <p className="text-xs font-semibold text-gray-800 mb-2">Complete your setup</p>
                  <p className="text-xs text-gray-500 mb-3">Finish setting up your account to start accepting payments.</p>
                  <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition">
                    Get started
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </div>

                {/* Expandable step */}
                <button
                  onClick={() => setExpandedStep(expandedStep === 2 ? null : 2)}
                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition"
                >
                  <span className="text-xs font-medium text-gray-700">Test your own preferred payment</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    className={`text-gray-400 transition-transform ${expandedStep === 2 ? "rotate-180" : ""}`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedStep === 2 && (
                  <div className="px-2 py-2 text-xs text-gray-500">
                    Use test card numbers to simulate payment scenarios in your sandbox environment.
                  </div>
                )}

                {/* Checklist */}
                <div className="mt-3 space-y-2">
                  {[
                    { label: "Submit your documents", done: true },
                    { label: "Verify your email", done: false },
                    { label: "Verify your business", done: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 border ${item.done ? "bg-green-500 border-green-500" : "border-gray-300"}`}>
                        {item.done && (
                          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-xs ${item.done ? "line-through text-gray-400" : "text-gray-700"}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </main>
      </div>

      {/* Onboarding tooltip overlay */}
      {tooltipStep > 0 && (
        <>
          {/* Dimmed overlay */}
          <div className="fixed inset-0 bg-black/50 z-40" onClick={handleTooltipSkip} />

          {/* Tooltip for Your Credential */}
          {tooltipStep === 1 && (
            <div
              className="fixed z-50"
              style={{
                top: credentialRef.current
                  ? credentialRef.current.getBoundingClientRect().top + credentialRef.current.offsetHeight / 2 - 60
                  : "40%",
                left: credentialRef.current
                  ? credentialRef.current.getBoundingClientRect().left - 320
                  : "50%",
              }}
            >
              <div className="bg-blue-600 text-white rounded-lg shadow-xl p-5 w-72 relative">
                <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-blue-600" />
                <p className="font-semibold text-sm mb-2">Your Credential</p>
                <p className="text-xs text-blue-100 leading-relaxed mb-4">
                  Here you can find your Merchant ID, Sandbox URL, and Callback URL. Use these to integrate with our payment API.
                </p>
                <div className="flex items-center justify-between">
                  <button onClick={handleTooltipSkip} className="text-xs text-blue-200 hover:text-white underline">
                    Skip tour
                  </button>
                  <button
                    onClick={handleTooltipNext}
                    className="bg-white text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-md hover:bg-blue-50 transition"
                  >
                    Next
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <div className="w-2 h-2 rounded-full bg-white" />
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                </div>
              </div>
            </div>
          )}

          {/* Tooltip for API Keys */}
          {tooltipStep === 2 && (
            <div
              className="fixed z-50"
              style={{
                top: apiKeysRef.current
                  ? apiKeysRef.current.getBoundingClientRect().top + apiKeysRef.current.offsetHeight / 2 - 60
                  : "50%",
                left: apiKeysRef.current
                  ? apiKeysRef.current.getBoundingClientRect().left - 320
                  : "50%",
              }}
            >
              <div className="bg-blue-600 text-white rounded-lg shadow-xl p-5 w-72 relative">
                <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-blue-600" />
                <p className="font-semibold text-sm mb-2">API Keys</p>
                <p className="text-xs text-blue-100 leading-relaxed mb-4">
                  Your publishable and secret API keys are here. Use them to authenticate requests to the 2C2P payment gateway.
                </p>
                <div className="flex items-center justify-between">
                  <button onClick={handleTooltipSkip} className="text-xs text-blue-200 hover:text-white underline">
                    Skip tour
                  </button>
                  <button
                    onClick={handleTooltipNext}
                    className="bg-white text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-md hover:bg-blue-50 transition"
                  >
                    Next
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <div className="w-2 h-2 rounded-full bg-white" />
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                </div>
              </div>
            </div>
          )}

          {/* Tooltip for Payments */}
          {tooltipStep === 3 && (
            <div
              className="fixed z-50"
              style={{
                top: paymentsRef.current
                  ? paymentsRef.current.getBoundingClientRect().top + paymentsRef.current.offsetHeight / 2 - 60
                  : "50%",
                left: paymentsRef.current
                  ? paymentsRef.current.getBoundingClientRect().right + 12
                  : "50%",
              }}
            >
              <div className="bg-blue-600 text-white rounded-lg shadow-xl p-5 w-72 relative">
                <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-blue-600" />
                <p className="font-semibold text-sm mb-2">Payments</p>
                <p className="text-xs text-blue-100 leading-relaxed mb-4">
                  Create payment links and start accepting payments. Click next to explore the payments page.
                </p>
                <div className="flex items-center justify-between">
                  <button onClick={handleTooltipSkip} className="text-xs text-blue-200 hover:text-white underline">
                    Skip tour
                  </button>
                  <button
                    onClick={handleTooltipNext}
                    className="bg-white text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-md hover:bg-blue-50 transition"
                  >
                    Next
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
