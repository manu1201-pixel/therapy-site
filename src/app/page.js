import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Office from './components/Office'; 
import FadeIn from './components/FadeIn';

export default function Home() {
  return (
    <main className="bg-cream min-h-screen text-charcoal font-body">
      <Navbar />
      <Hero />
      
      {/* Intro Section (Matches Lilac Template "Intro" text) */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h3 className="text-sage uppercase tracking-widest text-sm mb-4">Welcome</h3>
        <p className="font-heading text-3xl md:text-4xl leading-relaxed text-charcoal">
          "Therapy is a journey back to yourself. My goal is to help you navigate the noise of anxiety and find a place of grounded strength."
        </p>
        <p className="mt-6 text-gray-500 italic">- Dr. Maya Reynolds</p>
      </section>

      {/* About Section - Animated */}
      <FadeIn>
        <About />
      </FadeIn>

      {/* Services Section - Animated */}
      <FadeIn>
        <Services />
      </FadeIn>

      {/* Office Section - Animated */}
      <FadeIn>
        <Office />
      </FadeIn>

      {/* Simple Footer */}
      <footer className="bg-sage text-white py-10 text-center text-sm">
        <p>&copy; 2024 Dr. Maya Reynolds. All rights reserved.</p>
        <p className="mt-2 opacity-75">Santa Monica, CA | (555) 123-4567</p>
      </footer>
    </main>
  );
}
