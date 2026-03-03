export default function Services() {
  const services = [
    { title: "AI Applications", desc: "Custom LLM integrations and intelligent workflows." },
    { title: "SaaS Architecture", desc: "Scalable, secure, and performant platform development." },
    { title: "Next.js Websites", desc: "Enterprise-grade, SEO-optimized web experiences." },
    { title: "WordPress & Woo", desc: "Advanced custom headless e-commerce systems." }
  ];

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <h1 className="text-6xl font-bold tracking-tighter mb-16">Our Services</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
            <h3 className="text-2xl font-semibold mb-4 group-hover:text-accent transition-colors">{s.title}</h3>
            <p className="text-gray-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}