import { FiPlay, FiInfo } from 'react-icons/fi';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Stranger Things</h1>
        <p className="hero-description">
          When a young boy disappears, his friends, family and local police
          uncover a mystery involving secret government experiments and a strange
          creature from another world.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-play">
            <FiPlay /> Play
          </button>
          <button className="btn btn-info">
            <FiInfo /> More Info
          </button>
        </div>
      </div>

      <div className="hero-background">
        <div className="hero-overlay"></div>
        {/* This would be a background image in a real app */}
        <div className="placeholder-image"></div>
      </div>
    </div>
  );
}
