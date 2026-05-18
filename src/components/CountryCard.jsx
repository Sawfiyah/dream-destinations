import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useFlights } from "../context/FlightsContext";
import "./CountryCard.css";

function CountryCard({ country }) {
  const navigate = useNavigate();
  const { addFlight, isAdded } = useFlights();

  const name = country.name.common;
  const flag = country.flags?.svg;
  const capital = country.capital?.[0] || "N/A";
  const region = country.region || "N/A";
  const population = country.population?.toLocaleString() || "N/A";
  const added = isAdded(country.cca2);

  function handleAdd(e) {
    // Stop the click from also navigating to country detail
    e.stopPropagation();
    addFlight(country);
  }

  return (
    <motion.div
      className="card"
      onClick={() => navigate(`/country/${encodeURIComponent(name)}`)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <div className="card__flag">
        <img src={flag} alt={`${name} flag`} />
      </div>

      <div className="card__body">
        <h3 className="card__name">{name}</h3>
        <div className="card__details">
          <span>🏙 {capital}</span>
          <span>🌍 {region}</span>
          <span>👥 {population}</span>
        </div>
      </div>

      {/* Add to flights button */}
      <motion.button
        className={`card__add-btn ${added ? "card__add-btn--added" : ""}`}
        onClick={handleAdd}
        whileTap={{ scale: 0.95 }}
      >
        {added ? "✔ Added to My Flights" : "+ Add to My Flights"}
      </motion.button>
    </motion.div>
  );
}

export default CountryCard;
