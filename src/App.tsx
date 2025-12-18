
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-white selection:text-black">
      <Navigation />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <footer className="py-6 text-center text-zinc-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Adam Boba. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
