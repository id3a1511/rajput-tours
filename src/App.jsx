import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Destinations from './components/Destinations.jsx';
import Packages from './components/Packages.jsx';
import TourItinerary from './components/TourItinerary.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="rajasthani-page-bg min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Packages />
        <TourItinerary />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
