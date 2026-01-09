import { motion } from "framer-motion";

function PromoCard({ title, description, button, bgImage }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="promo-card-hero"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="promo-overlay">
        <div className="promo-content">
          <h5>{title}</h5>
          <p>{description}</p>
          <button className="btn btn-pink btn-sm">
            {button}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default PromoCard;
