import { useContext } from "react";
import { DateContext } from "../types/dateContext";

export function useDate() {
  const context = useContext(DateContext);

  if (!context) {
    throw new Error("useDate must be within DateProvider");
  }
  return context;
}
