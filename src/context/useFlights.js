import { useContext } from "react";
import { FlightsContext } from "./FlightsContext.js";

export function useFlights() {
  return useContext(FlightsContext);
}
