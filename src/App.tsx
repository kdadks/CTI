import { Routes, Route, BrowserRouter, useParams } from 'react-router-dom';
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
import ProtectedRoute from './components/auth/ProtectedRoute';

// Dashboard imports
import PMPortalPage from './pages/PMPortalPage';
import ExecutiveDashboardPage from './pages/ExecutiveDashboardPage';
import TrialsListPage from './pages/TrialsListPage';
import CreateTrialPage from './pages/CreateTrialPage';
import EditTrialPage from './pages/EditTrialPage';
import TrialDetailViewPage from './pages/TrialDetailViewPage';
import SitesListPage from './pages/SitesListPage';
import CreateSitePage from './pages/CreateSitePage';
import EditSitePage from './pages/EditSitePage';

// Wrapper components to handle URL parameters
const TrialDetailWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <TrialDetailViewPage trialId={id || ''} />;
};

const EditTrialWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <EditTrialPage trialId={id || ''} />;
};

const EditSiteWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <EditSitePage siteId={id || ''} />;
};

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
              
              {/* Dashboard Routes - Protected */}
              <Route path="/dashboard" element={
                <ProtectedRoute 
                  allowedRoles={['project_manager', 'admin']}
                  fallbackMessage="Dashboard access is restricted to Project Managers and Administrators only."
                >
                  <PMPortalPage />
                </ProtectedRoute>
              } />
              <Route path="/executive-dashboard" element={
                <ProtectedRoute 
                  allowedRoles={['executive', 'admin']}
                  fallbackMessage="Executive Dashboard access is restricted to Executives and Administrators only."
                >
                  <ExecutiveDashboardPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/trials" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <TrialsListPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/trials/new" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <CreateTrialPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/trials/:id" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <TrialDetailWrapper />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/trials/:id/edit" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <EditTrialWrapper />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/sites" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <SitesListPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/sites/new" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <CreateSitePage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/sites/:id/edit" element={
                <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
                  <EditSiteWrapper />
                </ProtectedRoute>
              } />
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