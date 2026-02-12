export default function Office() {
  return (
    <section className="py-20 px-6 bg-sage text-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left: Text Info */}
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-earth uppercase tracking-widest text-sm font-bold">The Space</h2>
          <h3 className="font-heading text-4xl text-cream">
            A Sanctuary in Santa Monica.
          </h3>
          <p className="font-body text-lg text-cream/90 leading-relaxed">
            Therapy works best when you feel safe. My office is designed to be a quiet retreat from the city noise—filled with natural light, comfortable seating, and total privacy.
          </p>
          <ul className="space-y-4 pt-4 font-body">
            <li className="flex items-center gap-3">
              <span className="text-earth text-xl">✓</span> Private waiting area
            </li>
            <li className="flex items-center gap-3">
              <span className="text-earth text-xl">✓</span> Soundproofed for confidentiality
            </li>
            <li className="flex items-center gap-3">
              <span className="text-earth text-xl">✓</span> Complimentary tea & water
            </li>
          </ul>
        </div>

        {/* Right: Office Image */}
        <div className="w-full md:w-1/2">
          <img 
            src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Therapy Office Interior" 
            className="w-full h-[400px] object-cover rounded-sm shadow-2xl border-4 border-cream/20"
          />
        </div>

      </div>
    </section>
  );
}