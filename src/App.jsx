import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Home from './pages/Home.jsx';
import MenuPage from './pages/MenuPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import LocationsPage from './pages/LocationsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-brand-charcoal px-6 text-center text-white">
      <p className="font-display text-7xl text-brand-gold md:text-9xl">404</p>
      <h1 className="mt-4 font-display text-2xl uppercase tracking-wide md:text-4xl">
        This page got eaten
      </h1>
      <p className="mt-3 max-w-md text-white/60">
        The page you are looking for does not exist — but the chicken is still hot.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-brand-red px-8 py-3 font-semibold text-white transition hover:bg-brand-darkred"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <CartDrawer />
      </BrowserRouter>
    </CartProvider>
  );
}
