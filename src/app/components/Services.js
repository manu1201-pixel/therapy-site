export default function Services() {
  const services = [
  {
    title: "Anxiety & Stress",
    description: "Overcome the constant worry and physical symptoms of stress. Learn tools to find calm in the chaos.",
    image: "https://images.pexels.com/photos/3756042/pexels-photo-3756042.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Trauma Recovery",
    description: "Heal from past wounds in a safe, paced environment. Reclaim your story and your sense of safety.",
    image: "https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Burnout Support",
    description: "For high-achievers feeling empty and exhausted. Rediscover your passion and set healthy boundaries.",
    image: "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

  return (
    <section id="services" className="py-20 px-8 bg-white text-center">
      <h2 className="font-heading text-4xl text-sage mb-12">How I Can Help</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center space-y-4 group cursor-pointer">
            <div className="overflow-hidden w-full h-64">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="font-heading text-2xl text-charcoal">{service.title}</h3>
            <p className="font-body text-gray-600 text-sm leading-relaxed max-w-xs">
              {service.description}
            </p>
            <span className="text-sage uppercase text-xs tracking-widest border-b border-sage pb-1">Learn More</span>
          </div>
        ))}
      </div>
    </section>
  );
}