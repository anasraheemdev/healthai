import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import About from './components/About';
import Features from './components/Features';
import Metrics from './components/Metrics';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import AdminDashboard from './pages/AdminDashboard';

// Main Landing Page Component
const LandingPage = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <About />
      <Features />
      <Metrics />
      <Team />
      <Contact />
      <Footer />
      <ChatBot />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

