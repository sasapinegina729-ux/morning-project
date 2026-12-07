import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import FeatureCards from './components/FeatureCards/FeatureCards';
import Placeholder from './pages/Placeholder';

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureCards />
    </>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<Placeholder title="Каталог" />} />
          <Route path="/workshops" element={<Placeholder title="Мастерская" />} />
          <Route path="/stories" element={<Placeholder title="Истории" />} />
          <Route path="/about" element={<Placeholder title="О бренде" />} />
          <Route path="/order" element={<Placeholder title="Заказ" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;