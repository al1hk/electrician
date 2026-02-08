import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Excellence } from './components/Excellence';
import { AboutUs } from './components/AboutUs';
import { SimpleSolutions } from './components/SimpleSolutions';
import { ServicesBento } from './components/ServicesBento';
import { Testimonials } from './components/Testimonials';
import { ProfessionalCare } from './components/ProfessionalCare';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-fixora-brown font-sans selection:bg-fixora-orange selection:text-white text-fixora-cream">
      <Navbar />
      <Hero />
      <Excellence />
      <AboutUs />
      <SimpleSolutions />
      <ServicesBento />
      <Testimonials />
      <ProfessionalCare />
      <Footer />
    </div>
  );
}

export default App;