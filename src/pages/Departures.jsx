import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Departures.css";

const DESTINATIONS = [
  {
    country: "Japan",
    code: "JP",
    emoji: "🇯🇵",
    flight: "DD1203",
    gate: "A12",
    status: "BOARDING",
  },
  {
    country: "France",
    code: "FR",
    emoji: "🇫🇷",
    flight: "DD4401",
    gate: "B03",
    status: "ON TIME",
  },
  {
    country: "Brazil",
    code: "BR",
    emoji: "🇧🇷",
    flight: "DD2290",
    gate: "C17",
    status: "ON TIME",
  },
  {
    country: "United Arab Emirates",
    code: "AE",
    emoji: "🇦🇪",
    flight: "DD3310",
    gate: "D05",
    status: "BOARDING",
  },
  {
    country: "United States",
    code: "US",
    emoji: "🇺🇸",
    flight: "DD1874",
    gate: "E22",
    status: "ON TIME",
  },
  {
    country: "Italy",
    code: "IT",
    emoji: "🇮🇹",
    flight: "DD5502",
    gate: "B11",
    status: "ON TIME",
  },
  {
    country: "Australia",
    code: "AU",
    emoji: "🇦🇺",
    flight: "DD7730",
    gate: "F08",
    status: "DELAYED",
  },
  {
    country: "South Korea",
    code: "KR",
    emoji: "🇰🇷",
    flight: "DD0934",
    gate: "A21",
    status: "ON TIME",
  },
  {
    country: "Egypt",
    code: "EG",
    emoji: "🇪🇬",
    flight: "DD1100",
    gate: "C04",
    status: "ON TIME",
  },
  {
    country: "United Kingdom",
    code: "GB",
    emoji: "🇬🇧",
    flight: "DD4423",
    gate: "D14",
    status: "BOARDING",
  },
  {
    country: "India",
    code: "IN",
    emoji: "🇮🇳",
    flight: "DD3301",
    gate: "B19",
    status: "ON TIME",
  },
  {
    country: "Mexico",
    code: "MX",
    emoji: "🇲🇽",
    flight: "DD2287",
    gate: "E07",
    status: "ON TIME",
  },
  {
    country: "China",
    code: "CN",
    emoji: "🇨🇳",
    flight: "DD5540",
    gate: "F01",
    status: "DELAYED",
  },
  {
    country: "Spain",
    code: "ES",
    emoji: "🇪🇸",
    flight: "DD4412",
    gate: "B07",
    status: "ON TIME",
  },
  {
    country: "Canada",
    code: "CA",
    emoji: "🇨🇦",
    flight: "DD1995",
    gate: "A03",
    status: "ON TIME",
  },
  {
    country: "Morocco",
    code: "MA",
    emoji: "🇲🇦",
    flight: "DD0871",
    gate: "C09",
    status: "BOARDING",
  },
  {
    country: "Argentina",
    code: "AR",
    emoji: "🇦🇷",
    flight: "DD3378",
    gate: "D20",
    status: "ON TIME",
  },
  {
    country: "Turkey",
    code: "TR",
    emoji: "🇹🇷",
    flight: "DD2241",
    gate: "E15",
    status: "ON TIME",
  },
  {
    country: "Greece",
    code: "GR",
    emoji: "🇬🇷",
    flight: "DD4467",
    gate: "B22",
    status: "ON TIME",
  },
  {
    country: "Thailand",
    code: "TH",
    emoji: "🇹🇭",
    flight: "DD0912",
    gate: "A17",
    status: "BOARDING",
  },
  {
    country: "Kenya",
    code: "KE",
    emoji: "🇰🇪",
    flight: "DD1134",
    gate: "C12",
    status: "ON TIME",
  },
  {
    country: "New Zealand",
    code: "NZ",
    emoji: "🇳🇿",
    flight: "DD7801",
    gate: "F18",
    status: "DELAYED",
  },
  {
    country: "Portugal",
    code: "PT",
    emoji: "🇵🇹",
    flight: "DD4389",
    gate: "B06",
    status: "ON TIME",
  },
  {
    country: "Peru",
    code: "PE",
    emoji: "🇵🇪",
    flight: "DD2356",
    gate: "D11",
    status: "ON TIME",
  },
  {
    country: "Iceland",
    code: "IS",
    emoji: "🇮🇸",
    flight: "DD5571",
    gate: "E03",
    status: "ON TIME",
  },
];

// Generate a realistic departure time starting from now
function generateTimes() {
  const times = [];
  let hour = 8;
  let minute = 0;
  for (let i = 0; i < DESTINATIONS.length; i++) {
    minute += Math.floor(Math.random() * 15) + 8;
    if (minute >= 60) {
      minute -= 60;
      hour++;
    }
    times.push(
      `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    );
  }
  return times;
}

const TIMES = generateTimes();

function Departures() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const traveller = JSON.parse(localStorage.getItem("traveller") || "{}");

  const filtered = useMemo(() => {
    if (!search) return DESTINATIONS;
    return DESTINATIONS.filter((d) =>
      d.country.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  function handleSelect(dest) {
    setSelected(dest);
  }

  function handleBoard() {
    // Save selected destination so boarding pass and country detail can use it
    localStorage.setItem("destination", JSON.stringify(selected));
    navigate("/boarding-pass");
  }

  return (
    <div className="dep">
      {/* Top bar */}
      <div className="dep__topbar">
        <span>✈ DREAM AIR — ABUJA INTERNATIONAL IMAGINATION</span>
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
        <h1 className="dep__title">✈ DEPARTURES</h1>
        <p className="dep__welcome">
          Welcome, <span>{traveller.name || "Dreamer"}</span> — pick your
          destination
        </p>

        <input
          className="dep__search"
          type="text"
          placeholder="Search a destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </motion.div>

      {/* Board */}
      <div className="dep__board">
        {/* Board header row */}
        <div className="dep__row dep__row--head">
          <span>TIME</span>
          <span>DESTINATION</span>
          <span>FLIGHT</span>
          <span>GATE</span>
          <span>STATUS</span>
        </div>

        {/* Board rows */}
        {filtered.map((dest, i) => (
          <motion.div
            key={dest.code}
            className={`dep__row ${selected?.code === dest.code ? "dep__row--selected" : ""}`}
            onClick={() => handleSelect(dest)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            whileHover={{ backgroundColor: "rgba(255, 215, 0, 0.07)" }}
          >
            <span className="dep__time">{TIMES[i]}</span>
            <span className="dep__dest">
              {dest.emoji} {dest.country.toUpperCase()}
            </span>
            <span>{dest.flight}</span>
            <span>{dest.gate}</span>
            <span
              className={`dep__status dep__status--${dest.status.toLowerCase().replace(" ", "-")}`}
            >
              {dest.status}
            </span>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="dep__empty">No flights found for "{search}"</div>
        )}
      </div>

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
              {selected.emoji} <strong>{selected.country}</strong> — Flight{" "}
              {selected.flight} · Gate {selected.gate}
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
