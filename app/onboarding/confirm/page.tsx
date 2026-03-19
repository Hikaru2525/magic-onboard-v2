"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, CheckCircle, XCircle } from "lucide-react";

const steps = [
  { label: "1", title: "Apply" },
  { label: "2", title: "Verify" },
  { label: "3", title: "Smart Review" },
  { label: "4", title: "Go-live" },
];

const documents = [
  { name: "Identity Card (Front)", uploaded: true },
  { name: "Identity Card (Back)", uploaded: true },
  { name: "Selfie with Identity Card", uploaded: false },
  { name: "Book Bank", uploaded: true },
];

function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, index) => {
        const num = index + 1;
        const isActive = num === current;
        const isCompleted = num < current;
        return (
          <div key={step.label} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors ${
                  isActive
                    ? "border-blue-600 text-blue-600 bg-white"
                    : isCompleted
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-300 text-gray-400 bg-white"
                }`}
              >
                {step.label}
              </div>
              <span className={`text-sm font-medium ${isActive ? "text-blue-600" : "text-gray-400"}`}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && <div className="w-16 h-px bg-gray-300 mx-4" />}
          </div>
        );
      })}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-blue-600 mb-4 pb-1 border-b border-gray-200">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-500">
        {label}{required && <span className="text-gray-500">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = "w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-300";

function TextInput({ value, placeholder }: { value?: string; placeholder?: string }) {
  return <input type="text" defaultValue={value} placeholder={placeholder || "—"} className={inputCls} />;
}

function SelectInput({ value }: { value: string }) {
  return (
    <div className="relative">
      <select className={`${inputCls} appearance-none pr-10`}>
        <option>{value}</option>
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  );
}

export default function ConfirmPage() {
  const [currentStep] = useState(1);
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-sm">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-12 flex items-center px-6 gap-3 flex-shrink-0">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
          <span className="text-white text-xs font-bold">M</span>
        </div>
        <span className="font-bold text-gray-900 text-sm">Magic Onboard</span>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Confirm your details</h1>
          <p className="text-sm text-gray-500">Review and confirm your application information</p>
        </div>

        <Stepper current={currentStep} />

        <div className="w-full max-w-2xl space-y-6">

          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Personal Info">
              <div className="grid grid-cols-2 gap-4">
                <Field label="First Name" required><TextInput value="Thanapong" /></Field>
                <Field label="Last Name" required><TextInput value="Niamnim" /></Field>
                <Field label="Phone No." required><TextInput value="1100000000" /></Field>
                <Field label="Login Email" required><TextInput value="thanapong.n+1@2c2p.com" /></Field>
                <Field label="Referral Code"><TextInput placeholder="—" /></Field>
              </div>
            </Section>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Account Information">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Bank Name" required><SelectInput value="Krungthai Bank (KTB)" /></Field>
                <Field label="Account Name" required><TextInput value="ttt" /></Field>
                <Field label="Account No." required><TextInput value="1100000000" /></Field>
                <Field label="Account Type" required><SelectInput value="Saving" /></Field>
              </div>
            </Section>
          </div>

          {/* Shop Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Shop Information">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Merchant / Shop Name" required><TextInput value="Totoland" /></Field>
                <Field label="Merchant / Shop Website"><TextInput placeholder="—" /></Field>
                <Field label="Business / Product Category" required><SelectInput value="Accommodation" /></Field>
                <Field label="Business / Product Type" required><SelectInput value="Home Rental" /></Field>
                <Field label="Sale Channel" required><SelectInput value="Website" /></Field>
              </div>
            </Section>
          </div>

          {/* TAX Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="TAX Information">
              <div className="grid grid-cols-2 gap-4">
                <Field label="FullName / Tax Name" required><TextInput value="Thanapong Niamnim" /></Field>
                <Field label="Citizen ID" required><TextInput value="1100000000000" /></Field>
                <Field label="Request full form tax invoice" required><SelectInput value="No" /></Field>
              </div>
            </Section>
          </div>

          {/* Tax Address */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Tax Address">
              <div className="grid grid-cols-2 gap-4">
                <Field label="No." required><TextInput value="31312" /></Field>
                <Field label="Moo"><TextInput value="1" /></Field>
                <Field label="Building / Village"><TextInput placeholder="—" /></Field>
                <Field label="Soi"><TextInput placeholder="—" /></Field>
                <Field label="Road"><TextInput placeholder="—" /></Field>
                <Field label="Postcode" required><TextInput value="10900" /></Field>
                <Field label="Province" required><SelectInput value="Bangkok" /></Field>
                <Field label="District" required><SelectInput value="Chatuchak" /></Field>
                <Field label="Sub District" required><SelectInput value="Ladyao" /></Field>
                <Field label="Country" required><SelectInput value="Thailand" /></Field>
              </div>
            </Section>
          </div>

          {/* Email Recipient */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Email Recipient">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Email 1" required><TextInput value="thanapong.n+1@2c2p.com" /></Field>
                <Field label="Email 2"><TextInput placeholder="—" /></Field>
                <Field label="Email 3"><TextInput placeholder="—" /></Field>
              </div>
            </Section>
          </div>

          {/* Contact Person */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Contact Person">
              <div className="space-y-4">
                <p className="text-xs text-gray-400 font-medium">Contact person 1</p>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Full Name" required><TextInput value="Thanapong Niamnim" /></Field>
                  <Field label="Phone No." required><TextInput value="1100000000" /></Field>
                  <Field label="Email" required><TextInput value="thanapong.n+1@2c2p.com" /></Field>
                </div>
                <p className="text-xs text-gray-400 font-medium pt-2">Contact person 2</p>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Full Name"><TextInput placeholder="—" /></Field>
                  <Field label="Phone No."><TextInput placeholder="—" /></Field>
                </div>
              </div>
            </Section>
          </div>

          {/* Attached Documents */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <Section title="Attached Documents">
              <div className="grid grid-cols-4 gap-3">
                {documents.map((doc) => (
                  <div
                    key={doc.name}
                    className={`border rounded-xl p-3 flex flex-col items-center gap-2 ${
                      doc.uploaded ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    {doc.uploaded
                      ? <CheckCircle className="w-6 h-6 text-green-500" />
                      : <XCircle className="w-6 h-6 text-gray-300" />}
                    <p className="text-xs text-center text-gray-700 font-medium leading-tight">{doc.name}</p>
                    <span className={`text-xs font-medium ${doc.uploaded ? "text-green-600" : "text-gray-400"}`}>
                      {doc.uploaded ? "Uploaded ✓" : "Not uploaded"}
                    </span>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pb-8">
            <a href="/onboarding" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
              ← Back
            </a>
            <button
              onClick={() => router.push("/submit")}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-16 py-3 rounded-lg transition-colors"
            >
              Register
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
