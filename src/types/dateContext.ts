import { createContext } from "react";

type DateContextType = {
  selectedMonth: number;
  selectedYear: number;
  setSelectedMonth: (month: number) => void;
  setSelectedYear: (year: number) => void;
};

export const DateContext = createContext<DateContextType | undefined>(
  undefined,
);
