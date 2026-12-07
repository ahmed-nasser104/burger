import Hero from '../components/Hero.jsx';
import PromoVideo from '../components/PromoVideo.jsx';
import BestSellers from '../components/BestSellers.jsx';
import FeaturedShowcase from '../components/FeaturedShowcase.jsx';
import WhyUs from '../components/WhyUs.jsx';
import Locations from '../components/Locations.jsx';
import Reviews from '../components/Reviews.jsx';
import Newsletter from '../components/Newsletter.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <PromoVideo />
      <BestSellers />
      <FeaturedShowcase />
      <WhyUs />
      <Locations />
      <Reviews />
      <Newsletter />
    </>
  );
}
