import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Features from './sections/Features';
import Manifesto from './sections/Manifesto';
import Pricing from './sections/Pricing';

function App() {
  return (
    <main className="relative bg-[#001A33] text-[#F5F5F5] font-sans antialiased selection:bg-[#00FFFF] selection:text-[#001A33]">
      <Navbar />

      <Hero />
      <Features />
      <Manifesto />
      <Pricing />

      <Footer />
    </main>
  );
}

export default App;
