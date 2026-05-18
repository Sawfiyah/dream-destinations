import { useState, useEffect } from "react";
import { FlightsContext } from "./FlightsContext.js";

function randomFlight() {
  const letters = "ABCDEFGH";
  const letter1 = letters[Math.floor(Math.random() * letters.length)];
  const letter2 = letters[Math.floor(Math.random() * letters.length)];
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `DD${letter1}${letter2}${number}`;
}

function randomGate() {
  const letters = ["A", "B", "C", "D", "E", "F"];
  const letter = letters[Math.floor(Math.random() * letters.length)];
  const number = Math.floor(Math.random() * 30) + 1;
  return `${letter}${String(number).padStart(2, "0")}`;
}

function randomStatus() {
  const statuses = [
    "ON TIME",
    "ON TIME",
    "ON TIME",
    "BOARDING",
    "BOARDING",
    "DELAYED",
  ];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

function generateTime(index) {
  let hour = 8;
  let minute = index * 18;
  hour += Math.floor(minute / 60);
  minute = minute % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function FlightsProvider({ children }) {
  const [flights, setFlights] = useState(() => {
    const saved = localStorage.getItem("myFlights");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("myFlights", JSON.stringify(flights));
  }, [flights]);

  function addFlight(country) {
    if (flights.find((f) => f.code === country.cca2)) return;
    const newFlight = {
      code: country.cca2,
      country: country.name.common,
      flag: country.flags?.svg,
      flight: randomFlight(),
      gate: randomGate(),
      status: randomStatus(),
      time: generateTime(flights.length),
    };
    setFlights((prev) => [...prev, newFlight]);
  }

  function removeFlight(code) {
    setFlights((prev) => prev.filter((f) => f.code !== code));
  }

  function isAdded(code) {
    return flights.some((f) => f.code === code);
  }

  return (
    <FlightsContext.Provider
      value={{ flights, addFlight, removeFlight, isAdded }}
    >
      {children}
    </FlightsContext.Provider>
  );
}
