"use client";

import { useState } from "react";
import { Info, Calendar, Clock, CheckCircle2, X } from "lucide-react";

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState<string>("India");
  const [zipCode, setZipCode] = useState<string>("");
  const [centre, setCentre] = useState<string>("");
  const [dateMonth, setDateMonth] = useState<string>("");
  const [dateDay, setDateDay] = useState<string>("");
  const [dateYear, setDateYear] = useState<string>("");
  const [timeHour, setTimeHour] = useState<string>("10");
  const [timeMin, setTimeMin] = useState<string>("30");
  const [timePeriod, setTimePeriod] = useState<string>("AM");
  const [showThankYou, setShowThankYou] = useState<boolean>(false);

  const companyLabels: Record<string, string> = {
    microsoft: "Microsoft",
    google: "Google",
    amazon: "Amazon",
    facebook: "Facebook",
    apple: "Apple",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white relative">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Message */}
        <p className="text-center text-lg">
          Great!! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["microsoft", "google", "amazon"].map((company) => (
            <button
              type="button"
              key={company}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(company)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company ? "bg-green-500" : "bg-gray-500"
                }`}
              ></span>
              {companyLabels[company]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["facebook", "apple"].map((company) => (
            <button
              type="button"
              key={company}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(company)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company ? "bg-green-500" : "bg-gray-500"
                }`}
              ></span>
              {companyLabels[company]}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-0.5 shrink-0" />
          <p>
            {companyLabels[selectedCompany]} has authorized you to take an
            assessment for C#, SQL Server, Web2.0, and React.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Select Country</label>
            <div className="relative">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-2">Select Zip Code</label>
            <div className="relative">
              <select
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="">Enter your area&apos;s Zip code</option>
                <option value="560041">560041 - Jayanagar, Bangalore</option>
                <option value="560025">560025 - Richmond Road, Bangalore</option>
                <option value="110001">110001 - New Delhi</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-2">Select Testing Centre</label>
            <div className="relative">
              <select
                value={centre}
                onChange={(e) => setCentre(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="">Enter your Centre</option>
                <option value="SkillKwiz Center - Jayanagar">
                  SkillKwiz Center - Jayanagar
                </option>
                <option value="SkillKwiz Center - Koramangala">
                  SkillKwiz Center - Koramangala
                </option>
                <option value="SkillKwiz Center - Whitefield">
                  SkillKwiz Center - Whitefield
                </option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  value={dateMonth}
                  onChange={(e) => setDateMonth(e.target.value)}
                  placeholder="MM"
                  maxLength={2}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={dateDay}
                  onChange={(e) => setDateDay(e.target.value)}
                  placeholder="DD"
                  maxLength={2}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={dateYear}
                  onChange={(e) => setDateYear(e.target.value)}
                  placeholder="YYYY"
                  maxLength={4}
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-2">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  value={timeHour}
                  onChange={(e) => setTimeHour(e.target.value)}
                  placeholder="10"
                  maxLength={2}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={timeMin}
                  onChange={(e) => setTimeMin(e.target.value)}
                  placeholder="30"
                  maxLength={2}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <select
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value)}
                  className="bg-[#333333] focus:outline-none text-center text-white"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="px-20 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-medium hover:opacity-90 transition-opacity shadow-md"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Thank You Popup Modal — high-contrast text clearly visible */}
      {showThankYou && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thank-you-title"
        >
          <div className="relative bg-white text-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-in fade-in zoom-in duration-200">
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              aria-label="Close popup"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>

            <h2
              id="thank-you-title"
              className="text-2xl font-bold text-[#00418d] mb-2"
            >
              Thank You!
            </h2>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Your skill assessment for{" "}
              <span className="font-semibold text-gray-900">
                {companyLabels[selectedCompany]}
              </span>{" "}
              has been scheduled successfully.
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-left text-xs text-gray-700 mb-6 space-y-1">
              <p>
                <span className="font-semibold text-[#00418d]">Location:</span>{" "}
                {country}
                {zipCode ? ` (${zipCode})` : ""}
              </p>
              {centre && (
                <p>
                  <span className="font-semibold text-[#00418d]">Centre:</span>{" "}
                  {centre}
                </p>
              )}
              {(dateMonth || dateDay || dateYear) && (
                <p>
                  <span className="font-semibold text-[#00418d]">Date:</span>{" "}
                  {dateMonth || "MM"}/{dateDay || "DD"}/{dateYear || "YYYY"}
                </p>
              )}
              <p>
                <span className="font-semibold text-[#00418d]">Time:</span>{" "}
                {timeHour}:{timeMin} {timePeriod}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="px-10 py-2.5 rounded-lg bg-[#335f92] text-white font-medium hover:bg-[#00418d] transition-colors shadow"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
