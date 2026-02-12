export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-cream">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left: Image of Dr. Maya */}
        <div className="w-full md:w-1/2">
          <img 
            src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Dr. Maya Reynolds" 
            className="w-full h-[500px] object-cover rounded-sm shadow-lg grayscale hover:grayscale-0 transition duration-700"
          />
        </div>

        {/* Right: Bio Text */}
        <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-sage uppercase tracking-widest text-sm font-bold">About Dr. Maya</h2>
          <h3 className="font-heading text-4xl text-charcoal">
            Healing for the High-Achiever.
          </h3>
          <p className="font-body text-lg text-gray-600 leading-relaxed">
            I am a licensed clinical psychologist based in Santa Monica, specializing in helping professionals navigate the intersection of success and stress.
          </p>
          <p className="font-body text-lg text-gray-600 leading-relaxed">
            My approach combines evidence-based CBT with mindfulness techniques to help you quiet the inner critic and reconnect with your authentic self. You don't have to carry the weight of the world alone.
          </p>
          
          <div className="pt-4">
             <button className="border-b-2 border-sage text-sage uppercase tracking-widest pb-1 hover:text-charcoal hover:border-charcoal transition">
               Read My Full Bio
             </button>
          </div>
        </div>

      </div>
    </section>
  );
}