export default function Process() {
  const steps = ["Strategy", "Architecture", "Development", "Optimization", "Launch"];
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <h1 className="text-6xl font-bold tracking-tighter mb-16">Our Process</h1>
      <div className="space-y-12">
        {steps.map((step, i) => (
          <div key={i} className="flex gap-8 items-start group">
            <div className="text-4xl font-bold text-white/20 group-hover:text-accent transition-colors">0{i + 1}</div>
            <div>
              <h3 className="text-3xl font-semibold mb-4">{step}</h3>
              <p className="text-gray-400 max-w-2xl">We follow a rigorous process to ensure high-quality delivery, focusing on performance, scalability, and premium design.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}