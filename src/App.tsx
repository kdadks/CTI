import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TrialsPage from './pages/TrialsPage';
import TrialDetailPage from './pages/TrialDetailPage';
import PatientPortalPage from './pages/PatientPortalPage';
import ProfessionalPortalPage from './pages/ProfessionalPortalPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import EnhancedChatBot from './components/features/EnhancedChatBot';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/trials" element={<TrialsPage />} />
              <Route path="/trials/:id" element={<TrialDetailPage />} />
              <Route path="/patient-portal" element={<PatientPortalPage />} />
              <Route path="/professional-portal" element={<ProfessionalPortalPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
          <EnhancedChatBot />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;