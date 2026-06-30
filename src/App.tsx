import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NextParty from './components/NextParty';
import WhatWeDo from './components/WhatWeDo';
import Benefits from './components/Benefits';
import WhatWeOffer from './components/WhatWeOffer';
import HowItWorks from './components/HowItWorks';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans antialiased selection:bg-fluor selection:text-black">
      {/* Custom interactive mouse cursor */}
      <CustomCursor />

      {/* Navigation bar */}
      <Navbar />

      {/* Hero section */}
      <Hero onCtaClick={scrollToContact} />

      {/* Highlighted next after party */}
      <NextParty />

      {/* What we do */}
      <WhatWeDo />

      {/* Strategic benefits for partners */}
      <Benefits />

      {/* Services and core offers */}
      <WhatWeOffer />

      {/* Interactive how it works steps */}
      <HowItWorks />

      {/* Call to action proposal form */}
      <ContactForm />

      {/* Footnote and contact */}
      <Footer />
    </div>
  );
}
