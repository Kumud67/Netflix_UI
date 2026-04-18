import { FiPlay, FiPlus, FiThumbsUp } from 'react-icons/fi';
import '../styles/MovieCard.css';

interface MovieCardProps {
  id: number;
  title: string;
  image?: string;
  rating?: number;
}

export default function MovieCard({ id, title, image, rating }: MovieCardProps) {
  const bgColor = `hsl(${id * 45}, 70%, 50%)`;

  return (
    <div className="movie-card">
      <div 
        className="movie-image"
        style={{ backgroundColor: image ? 'transparent' : bgColor, backgroundImage: image ? `url(${image})` : 'none' }}
      >
        <div className="movie-overlay">
          <div className="movie-actions">
            <button className="action-btn play-btn" title="Play">
              <FiPlay size={24} />
            </button>
            <button className="action-btn" title="Add to List">
              <FiPlus size={24} />
            </button>
            <button className="action-btn" title="Like">
              <FiThumbsUp size={24} />
            </button>
          </div>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        {rating && <p className="movie-rating">⭐ {rating}/10</p>}
      </div>
    </div>
  );
}
