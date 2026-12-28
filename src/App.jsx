import { Route, useLocation } from 'react-router-dom';
import PageTransition from './components/PageTransition';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import SelectedWork from './sections/SelectedWork';
import WealthifiedCaseStudy from './pages/WealthifiedCaseStudy';
import AutistemCaseStudy from './pages/AutistemCaseStudy';
import HomeMaintenanceCaseStudy from './pages/HomeMaintenanceCaseStudy';
import About from './pages/About';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function Home() {
  return (
    <main className="min-h-screen font-sans text-[#101111] selection:bg-[#DCEFF5] bg-[#F7FAFA]">
      <Hero />
      <SelectedWork />
    </main>
  );
}

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isLightSurface =
    isHome ||
    location.pathname === '/work/autistem' ||
    location.pathname === '/work/wealthified' ||
    location.pathname === '/work/home-maintenance' ||
    location.pathname === '/about';

  return (
    <div
      className={`flex flex-col overflow-x-clip ${
        isLightSurface ? 'bg-[#F7FAFA]' : 'bg-[#F8F7F4] md:bg-[#F8F7F4]'
      }`}
    >
      <ScrollToTop />
      <Navigation />
      <div className={isHome ? '' : 'pt-[88px]'}>
        <PageTransition>
          <Route path="/" element={<Home />} />
          <Route path="/work/wealthified" element={<WealthifiedCaseStudy />} />
          <Route path="/work/autistem" element={<AutistemCaseStudy />} />
          <Route path="/work/home-maintenance" element={<HomeMaintenanceCaseStudy />} />
          <Route path="/about" element={<About />} />
        </PageTransition>
      </div>
      <Footer />
    </div>
  );
}

export default App;
