export default function Work() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <h1 className="text-6xl font-bold tracking-tighter mb-16">Case Studies</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-video bg-white/5 rounded-2xl border border-white/10 mb-6 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Project Alpha {i}</h3>
            <p className="text-gray-400">Next.js • Tailwind • AI Integration</p>
          </div>
        ))}
      </div>
    </div>
  );
}