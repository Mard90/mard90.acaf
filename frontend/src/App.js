import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useEffect } from 'react';
import './App.css';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';

// Public Pages
import HomePage from './pages/HomePage';
import ActivitiesPage from './pages/ActivitiesPage';
import ActivityDetailPage from './pages/ActivityDetailPage';
import EventsPage from './pages/EventsPage';
import DiaryPage from './pages/DiaryPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import BoardPage from './pages/BoardPage';

// Admin Pages
import {
  AdminLogin,
  AdminCallback,
  AdminLayout,
  AdminDashboard,
  AdminActivities,
  AdminMessages,
  AdminConfig,
} from './pages/admin';

// Auth Context
import { AuthProvider } from './contexts/AuthContext';

// Scroll to Top Component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Public Layout Component
const PublicLayout = ({ children }) => (
  <>
    <Header />
    <main>{children}</main>
    <Footer />
    <WhatsAppButton />
  </>
);

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/atividades" element={<PublicLayout><ActivitiesPage /></PublicLayout>} />
            <Route path="/atividades/:slug" element={<PublicLayout><ActivityDetailPage /></PublicLayout>} />
            <Route path="/eventos" element={<PublicLayout><EventsPage /></PublicLayout>} />
            <Route path="/diario" element={<PublicLayout><DiaryPage /></PublicLayout>} />
            <Route path="/diario/:id" element={<PublicLayout><BlogPostPage /></PublicLayout>} />
            <Route path="/contacto" element={<PublicLayout><ContactPage /></PublicLayout>} />
            <Route path="/corpos-sociais" element={<PublicLayout><BoardPage /></PublicLayout>} />

            {/* Admin Auth Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/callback" element={<AdminCallback />} />

            {/* Admin Protected Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="atividades" element={<AdminActivities />} />
              <Route path="mensagens" element={<AdminMessages />} />
              <Route path="config" element={<AdminConfig />} />
              {/* Placeholder routes for other admin pages */}
              <Route path="eventos" element={<ComingSoon title="Eventos" />} />
              <Route path="diario" element={<ComingSoon title="Diário" />} />
              <Route path="corpos-sociais" element={<ComingSoon title="Corpos Sociais" />} />
              <Route path="galeria" element={<ComingSoon title="Galeria" />} />
              <Route path="museu" element={<ComingSoon title="Museu" />} />
              <Route path="marchas" element={<ComingSoon title="Marchas" />} />
            </Route>
          </Routes>
          <Toaster position="top-right" richColors />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

// Coming Soon placeholder component
const ComingSoon = ({ title }) => (
  <div className="text-center py-12">
    <h1 className="text-2xl font-bold text-[hsl(25,40%,15%)] mb-2">Gestão de {title}</h1>
    <p className="text-muted-foreground">Esta secção está em desenvolvimento.</p>
    <p className="text-sm text-muted-foreground mt-2">A funcionalidade estará disponível em breve.</p>
  </div>
);

export default App;
