import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LiquidGlassFilter from './components/LiquidGlassFilter';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import PlumbingPage from './pages/PlumbingPage';
import InstallationAndRepairPage from './pages/InstallationAndRepairPage';
import ConstructionServicesPage from './pages/ConstructionServicesPage';
import WaterPurificationPage from './pages/WaterPurificationPage';
import OurWorkPage from './pages/OurWorkPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactUsPage from './pages/ContactUsPage';
import FreeEstimatePage from './pages/FreeEstimatePage';

export default function App() {
  return (
    <BrowserRouter>
      <LiquidGlassFilter />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/services" element={<Navigate to="/plumbing" replace />} />
        <Route path="/plumbing" element={<PlumbingPage />} />
        <Route path="/installation-and-repair" element={<InstallationAndRepairPage />} />
        <Route path="/construction-services" element={<ConstructionServicesPage />} />
        <Route path="/water-purification" element={<WaterPurificationPage />} />
        <Route path="/our-work" element={<OurWorkPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/free-estimate" element={<FreeEstimatePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
