import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useFlights } from "../context/FlightsContext";
import "./Departures.css";

function Departures() {
  const navigate = useNavigate();
  const { flights, removeFlight } = useFlights();
  const [selected, setSelected] = useState(null);
  const traveller = JSON.parse(localStorage.getItem("traveller") || "{}");

  function handleSelect(flight) {
    setSelected(flight);
  }

  function handleBoard() {
    localStorage.setItem("destination", JSON.stringify(selected));
    navigate("/boarding-pass");
  }

  function handleRemove(e, code) {
    e.stopPropagation();
    removeFlight(code);
    if (selected?.code === code) setSelected(null);
  }

  return (
    <div className="dep">
      {/* Top bar */}
      <div className="dep__topbar">
        <span>✈ DREAM AIR — IMAGINATION INTERNATIONAL AIRPORT</span>
        <span>
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      {/* Title */}
      <motion.div
        className="dep__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="dep__title">✈ MY DEPARTURES</h1>
        <p className="dep__welcome">
          Welcome, <span>{traveller.name || "Dreamer"}</span> to your personal
          flight board
        </p>

        <button className="dep__back-btn" onClick={() => navigate("/explore")}>
          + Add More Countries
        </button>
      </motion.div>

      {/* Empty state */}
      {flights.length === 0 && (
        <div className="dep__empty-full">
          <p>✈ Your departures board is empty</p>
          <button
            className="dep__board-btn"
            onClick={() => navigate("/explore")}
          >
            Browse Destinations
          </button>
        </div>
      )}

      {/* Board */}
      {flights.length > 0 && (
        <div className="dep__board">
          {/* Board header row */}
          <div className="dep__row dep__row--head">
            <span>TIME</span>
            <span>DESTINATION</span>
            <span>FLIGHT</span>
            <span>GATE</span>
            <span>STATUS</span>
            <span></span>
          </div>

          {/* Flight rows */}
          {flights.map((flight, i) => (
            <motion.div
              key={flight.code}
              className={`dep__row ${selected?.code === flight.code ? "dep__row--selected" : ""}`}
              onClick={() => handleSelect(flight)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              whileHover={{ backgroundColor: "rgba(255, 215, 0, 0.07)" }}
            >
              <span className="dep__time">{flight.time}</span>
              <span className="dep__dest">
                <img
                  src={`https://flagcdn.com/24x18/${flight.code.toLowerCase()}.png`}
                  alt=""
                  style={{ marginRight: 8, verticalAlign: "middle" }}
                />
                {flight.country.toUpperCase()}
              </span>
              <span>{flight.flight}</span>
              <span>{flight.gate}</span>
              <span
                className={`dep__status dep__status--${flight.status.toLowerCase().replace(" ", "-")}`}
              >
                {flight.status}
              </span>
              <span>
                <button
                  className="dep__remove-btn"
                  onClick={(e) => handleRemove(e, flight.code)}
                  title="Remove"
                >
                  ✕
                </button>
              </span>
            </motion.div>
          ))}
        </div>
      )}

      {/* Boarding prompt */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="dep__prompt"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.4 }}
          >
            <p>
              <strong>{selected.country}</strong> — Flight {selected.flight} ·
              Gate {selected.gate}
            </p>
            <motion.button
              className="dep__board-btn"
              onClick={handleBoard}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Generate Boarding Pass ✈
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Departures;
