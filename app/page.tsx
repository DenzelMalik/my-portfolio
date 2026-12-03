import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] font-sans text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Hero />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}