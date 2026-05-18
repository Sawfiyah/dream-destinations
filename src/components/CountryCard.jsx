import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./CountryCard.css";

function CountryCard({ country }) {
  const navigate = useNavigate();

  const name = country.name.common;
  const flag = country.flags?.svg;
  const capital = country.capital?.[0] || "N/A";
  const region = country.region || "N/A";
  const population = country.population?.toLocaleString() || "N/A";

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

      <div className="card__hover-cta">Explore Country →</div>
    </motion.div>
  );
}

export default CountryCard;
