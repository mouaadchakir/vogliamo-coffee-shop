import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import MenuSection from './components/MenuSection.jsx';
import Gallery from './components/Gallery.jsx';
import LocationContact from './components/LocationContact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen bg-cream-50 text-coffee-900">
      <Navbar />
      <main>
        <section id="accueil">
          <Hero />
        </section>
        <section id="a-propos" className="py-20 md:py-28">
          <About />
        </section>
        <section id="menu" className="py-20 md:py-28 bg-cream-100">
          <MenuSection />
        </section>
        <section id="galerie" className="py-20 md:py-28">
          <Gallery />
        </section>
        <section id="contact" className="py-20 md:py-28 bg-cream-100">
          <LocationContact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
