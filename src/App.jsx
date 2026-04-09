import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Results from './pages/Results';
import Packages from './pages/Packages';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
        <Route path="/packages" element={<Packages />} />
      </Routes>
    </Router>
  );
}

// postgresql://neondb_owner:npg_gBP6zMb5yeRN@ep-crimson-king-a1hjmdr0.ap-southeast-1.aws.neon.tech/neondb?sslmode=require

// postgresql://neondb_owner:npg_gBP6zMb5yeRN@ep-crimson-king-a1hjmdr0.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
