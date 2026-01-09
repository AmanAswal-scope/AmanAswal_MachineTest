import { motion } from "framer-motion";

function GameCard({ title, image }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="game-card-exact"
    >
      <img src={image} alt={title} />

      {/* Overlay */}
      <div className="game-overlay">
        <h5>{title}</h5>

        <button className="btn btn-play">
          Play Now
        </button>
      </div>
    </motion.div>
  );
}

export default GameCard;
