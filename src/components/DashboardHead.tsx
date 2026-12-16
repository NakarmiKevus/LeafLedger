import Button from "./Button";
import Download from "../assets/download.png";
import { useDate } from "../context/useDate";
import { useState } from "react";

type DashboardHeadProps = {
  title: string;
  description: string;
};

function DashboardHead({ title, description }: DashboardHeadProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { selectedMonth, selectedYear, setSelectedMonth, setSelectedYear } =
    useDate();

  const monthName = new Date(selectedYear, selectedMonth - 1).toLocaleString(
    "en-US",
    { month: "short" },
  );

  return (
    <div className="flex justify-between bg-white px-6 py-4 border-b border-gray-300">
      <div className="flex flex-col">
        <p className="font-semibold text-xl tracking-wide">{title}</p>
        <p className="text-sm text-slate-700">{description}</p>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative">
          <Button
            varient="secondary"
            className="flex items-center"
            onClick={() => setShowDatePicker(!showDatePicker)}
          >
            {monthName} {selectedYear}
          </Button>

          {showDatePicker && (
            <div className="absolute right-0 top-full mt-2 z-50 bg-white border border-gray-300 rounded-xl shadow-lg p-4 w-64">
              <p className="font-semibold mb-3">Select month and year</p>

              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg p-2 mb-3"
              >
                {Array.from({ length: 12 }, (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {new Date(2026, index).toLocaleString("en-US", {
                      month: "long",
                    })}
                  </option>
                ))}
              </select>

              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg p-2"
              >
                {Array.from({ length: 5 }, (_, index) => {
                  const year = new Date().getFullYear() - 2 + index;

                  return (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  );
                })}
              </select>

              <Button
                className="w-full mt-3"
                onClick={() => setShowDatePicker(false)}
              >
                Done
              </Button>
            </div>
          )}
        </div>

        <Button varient="secondary" className="flex gap-2 items-center">
          <img src={Download} alt="download" className="w-5 h-5" />
          Export CSV
        </Button>
      </div>
    </div>
  );
}

export default DashboardHead;
