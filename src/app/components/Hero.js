export default function Hero() {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center text-center px-4">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img 
          src="https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
          alt="Peaceful Therapy Office" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-sage/20"></div> {/* Green tint overlay */}
      </div>

      {/* Text Content */}
      <div className="relative z-10 max-w-3xl space-y-6">
        <h1 className="font-heading text-5xl md:text-7xl text-charcoal drop-shadow-md">
          Find Your Balance.
        </h1>
        <p className="font-body text-xl md:text-2xl text-charcoal/90 font-light">
          Compassionate therapy for anxiety, trauma, and burnout in Santa Monica.
        </p>
        <button className="mt-8 bg-sage text-white px-8 py-3 rounded-none uppercase tracking-widest text-sm hover:bg-charcoal transition duration-300">
          Book a Free Consultation
        </button>
      </div>
    </section>
  );
}