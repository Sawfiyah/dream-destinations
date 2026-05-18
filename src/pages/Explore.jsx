import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import { useFlights } from "../context/FlightsContext";
import "./Explore.css";

const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

function Explore() {
  const { countries, loading, error } = useCountries();
  const { flights } = useFlights();
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return countries.filter((c) => {
      const matchesSearch = c.name.common
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesRegion = region === "All" || c.region === region;
      return matchesSearch && matchesRegion;
    });
  }, [countries, search, region]);

  return (
    <div className="explore">
      {/* Header */}
      <div className="explore__header">
        <motion.h1
          className="explore__title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🌍 Where To?
        </motion.h1>
        <p className="explore__sub">
          Pick the countries you dream of visiting — build your personal
          departures board
        </p>
      </div>

      {/* Search & Filter bar */}
      <div className="explore__controls">
        <input
          className="explore__search"
          type="text"
          placeholder="🔍  Search a country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="explore__filters">
          {regions.map((r) => (
            <button
              key={r}
              className={`explore__filter-btn ${region === r ? "active" : ""}`}
              onClick={() => setRegion(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* States */}
      {loading && (
        <div className="explore__state">
          <p>✈ Loading destinations...</p>
        </div>
      )}

      {error && (
        <div className="explore__state">
          <p>{error}</p>
        </div>
      )}

      {/* Country grid */}
      {!loading && !error && (
        <motion.div
          className="explore__grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {filtered.length > 0 ? (
            filtered.map((country) => (
              <CountryCard key={country.cca2} country={country} />
            ))
          ) : (
            <div className="explore__state">
              <p>No countries found for "{search}" 😔</p>
            </div>
          )}
        </motion.div>
      )}

      {/* Floating Go to Departures button — appears once at least 1 flight is added */}
      <AnimatePresence>
        {flights.length > 0 && (
          <motion.div
            className="explore__fab"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.4 }}
          >
            <span className="explore__fab-count">{flights.length}</span>
            <span>flight{flights.length > 1 ? "s" : ""} added</span>
            <motion.button
              className="explore__fab-btn"
              onClick={() => navigate("/departures")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Go to Departures ✈
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Explore;
