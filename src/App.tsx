
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { BrowseDesigners } from './pages/BrowseDesigners';
import { DesignerProfile } from './pages/DesignerProfile';
import { DesignerLanding } from './pages/DesignerLanding';
import { DesignerDashboard } from './pages/DesignerDashboard';
import { EditProfile } from './pages/EditProfile';
import { QuoteCalculator } from './pages/QuoteCalculator';
import { ProductCatalog } from './pages/ProductCatalog';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  // Don't show header/footer on Dashboard or Login pages for a cleaner app feel
  const isDashboard = location.pathname.startsWith('/dashboard');
  
  return (
    <>
      {!isDashboard && <Header />}
      <main>{children}</main>
      {!isDashboard && <Footer />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/browse" element={<BrowseDesigners />} />
          <Route path="/profile/:id" element={<DesignerProfile />} />
          <Route path="/quote/:id" element={<QuoteCalculator />} />
          <Route path="/landing" element={<DesignerLanding />} />
          <Route path="/dashboard" element={<DesignerDashboard />} />
          <Route path="/dashboard/edit-profile" element={<EditProfile />} />
          <Route path="/catalog" element={<ProductCatalog />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
