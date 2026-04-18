import Header from './components/Header';
import Hero from './components/Hero';
import Row from './components/Row';
import Footer from './components/Footer';
import './styles/App.css';

// Sample movie data
const movies = [
  { id: 1, title: 'Stranger Things', rating: 8.7 },
  { id: 2, title: 'The Crown', rating: 8.5 },
  { id: 3, title: 'Bridgerton', rating: 8.2 },
  { id: 4, title: 'Wednesday', rating: 8.1 },
  { id: 5, title: 'Dahmer', rating: 8.5 },
  { id: 6, title: 'The Diplomat', rating: 7.8 },
  { id: 7, title: 'You', rating: 8.0 },
  { id: 8, title: 'Squid Game', rating: 8.0 },
];

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Hero />
        <Row title="Trending Now" movies={movies} />
        <Row title="New & Popular" movies={[...movies].reverse()} />
        <Row title="Continue Watching" movies={movies.slice(0, 6)} />
        <Row title="Top Rated Series" movies={[...movies].sort((a, b) => (b.rating || 0) - (a.rating || 0))} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
