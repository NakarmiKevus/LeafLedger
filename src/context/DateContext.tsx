import { useState, type ReactNode } from "react";
import { DateContext } from "../types/dateContext";

type DateProviderProps = {
  children: ReactNode;
};

export function DateProvider({ children }: DateProviderProps) {
  const currentDate = new Date();

  const [selectedMonth, setSelectedMonth] = useState(
    currentDate.getMonth() + 1,
  );

  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

  return (
    <DateContext.Provider
      value={{
        selectedMonth,
        selectedYear,
        setSelectedMonth,
        setSelectedYear,
      }}
    >
      {children}
    </DateContext.Provider>
  );
}
