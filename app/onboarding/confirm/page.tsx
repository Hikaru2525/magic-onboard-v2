"use client";

import { useRouter } from "next/navigation";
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
  XCircle,
  ArrowLeft,
} from "lucide-react";

const steps = [
  { label: "Step 1", title: "Apply" },
  { label: "Step 2", title: "Verify" },
  { label: "Step 3", title: "Smart Review" },
  { label: "Step 4", title: "Go-live" },
];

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

function Stepper() {
  const currentStep = 2;
  return (
    <div className="flex items-center justify-center py-6">
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        return (
          <div key={step.label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                  isActive
                    ? "bg-blue-600 border-blue-600 text-white"
                    : isCompleted
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  isActive ? "text-blue-600" : isCompleted ? "text-blue-500" : "text-gray-400"
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-16 h-0.5 mx-1 mb-5 ${
                  stepNum < currentStep ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-sm font-semibold text-blue-600 mb-3">{title}</h2>
  );
}

function InfoRow({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-2">
      {items.map((item) => (
        <div key={item.label} className="flex gap-2">
          <span className="text-xs text-gray-500 min-w-32 flex-shrink-0">{item.label}:</span>
          <span className="text-xs text-gray-900 font-medium">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

function Divider() {
  return <hr className="border-gray-200 my-4" />;
}

const documents = [
  { name: "Identity Card (Front)", uploaded: true },
  { name: "Identity Card (Back)", uploaded: true },
  { name: "Selfie with Identity Card", uploaded: false },
  { name: "Book Bank", uploaded: true },
];

export default function ConfirmPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans">
      <TopNavbar />

      <div className="flex flex-1 min-h-0">
        <MiniSidebar />

        <div className="flex-1 overflow-y-auto">
          {/* Stepper */}
          <div className="bg-white border-b border-gray-200 px-6">
            <Stepper />
          </div>

          {/* Main content */}
          <div className="max-w-4xl mx-auto px-6 py-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h1 className="text-base font-bold text-blue-600 mb-4">
                Confirm Application Information
              </h1>

              <Divider />

              {/* Personal Info */}
              <SectionTitle title="Personal Info" />
              <InfoRow
                items={[
                  { label: "First Name", value: "Thanapong" },
                  { label: "Last Name", value: "Niamnim" },
                  { label: "Phone No.", value: "1100000000" },
                  { label: "Login Email", value: "thanapong.n+1@2c2p.com" },
                  { label: "Referral Code", value: "-" },
                ]}
              />

              <Divider />

              {/* Account Information */}
              <SectionTitle title="Account Information" />
              <InfoRow
                items={[
                  { label: "Bank Name", value: "Krungthai Bank (KTB)" },
                  { label: "Account Name", value: "ttt" },
                  { label: "Account No.", value: "1100000000" },
                  { label: "Account Type", value: "Saving" },
                ]}
              />

              <Divider />

              {/* Shop Information */}
              <SectionTitle title="Shop Information" />
              <InfoRow
                items={[
                  { label: "Merchant/Shop Name", value: "Totoland" },
                  { label: "Merchant/Shop Website", value: "-" },
                  { label: "Business/Product Category", value: "Accommodation" },
                  { label: "Business/Product Type", value: "Home Rental" },
                  { label: "Sale Channel", value: "Website" },
                ]}
              />

              <Divider />

              {/* TAX Information */}
              <SectionTitle title="TAX Information" />
              <InfoRow
                items={[
                  { label: "FullName/Tax Name", value: "Thanapong Niamnim" },
                  { label: "Citizen ID", value: "1100000000000" },
                  { label: "Request full form tax invoice", value: "No" },
                ]}
              />

              <Divider />

              {/* Tax Address */}
              <SectionTitle title="Tax Address" />
              <InfoRow
                items={[
                  { label: "No.", value: "31312" },
                  { label: "Moo", value: "1" },
                  { label: "Building/Village", value: "-" },
                  { label: "Soi", value: "-" },
                  { label: "Road", value: "-" },
                  { label: "Postcode", value: "10900" },
                  { label: "Province", value: "Bangkok" },
                  { label: "District", value: "Chatuchak" },
                  { label: "Sub District", value: "Ladyao" },
                  { label: "Country", value: "Thailand" },
                ]}
              />

              <Divider />

              {/* Email Recipient */}
              <SectionTitle title="Email Recipient" />
              <InfoRow
                items={[
                  { label: "Email 1", value: "thanapong.n+1@2c2p.com" },
                  { label: "Email 2", value: "-" },
                  { label: "Email 3", value: "-" },
                ]}
              />

              <Divider />

              {/* Contact Person */}
              <SectionTitle title="Contact Person" />
              <div className="mb-2">
                <p className="text-xs text-gray-500 font-medium mb-2">Contact person 1:</p>
                <InfoRow
                  items={[
                    { label: "Fullname", value: "Thanapong Niamnim" },
                    { label: "Phone No.", value: "1100000000" },
                    { label: "Email", value: "thanapong.n+1@2c2p.com" },
                  ]}
                />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-2">Contact person 2:</p>
                <InfoRow
                  items={[
                    { label: "Fullname", value: "-" },
                    { label: "Phone No.", value: "-" },
                  ]}
                />
              </div>

              <Divider />

              {/* Attached Documents */}
              <SectionTitle title="Attached Documents" />
              <div className="grid grid-cols-4 gap-3">
                {documents.map((doc) => (
                  <div
                    key={doc.name}
                    className={`border rounded-lg p-3 flex flex-col items-center gap-2 ${
                      doc.uploaded
                        ? "border-green-200 bg-green-50"
                        : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    {doc.uploaded ? (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    ) : (
                      <XCircle className="w-6 h-6 text-gray-300" />
                    )}
                    <p className="text-xs text-center text-gray-700 font-medium leading-tight">
                      {doc.name}
                    </p>
                    <span
                      className={`text-xs font-medium ${
                        doc.uploaded ? "text-green-600" : "text-gray-400"
                      }`}
                    >
                      {doc.uploaded ? "Uploaded ✓" : "Not uploaded"}
                    </span>
                  </div>
                ))}
              </div>

              <Divider />

              {/* Bottom actions */}
              <div className="flex items-center justify-between pt-2">
                <a
                  href="/onboarding"
                  className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </a>
                <button
                  onClick={() => router.push("/submit")}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-8 py-2.5 rounded-lg transition-colors"
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
