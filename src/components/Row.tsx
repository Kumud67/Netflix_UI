import { useState, useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from './MovieCard';
import '../styles/Row.css';

interface Movie {
  id: number;
  title: string;
  rating?: number;
}

interface RowProps {
  title: string;
  movies: Movie[];
}

export default function Row({ title, movies }: RowProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollPosition =
        direction === 'left'
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      setIsScrolled(scrollContainerRef.current.scrollLeft > 0);
    }
  };

  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        {isScrolled && (
          <button
            className="scroll-btn scroll-btn-left"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            <FiChevronLeft size={28} />
          </button>
        )}
        <div
          className="row-scroll-container"
          ref={scrollContainerRef}
          onScroll={handleScroll}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="row-item">
              <MovieCard
                id={movie.id}
                title={movie.title}
                rating={movie.rating}
              />
            </div>
          ))}
        </div>
        <button
          className="scroll-btn scroll-btn-right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <FiChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}
