import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">Why Choose Us</h2>
            <p className="text-gray-400 text-lg mb-8">
              We combine cutting-edge technology with premium design to deliver digital products that stand out.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">10x</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Performance</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99%</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="h-[400px] bg-white/5 rounded-3xl border border-white/10 p-8 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-accent/20 blur-xl absolute" />
            <div className="w-48 h-48 border border-white/20 rounded-full relative z-10" />
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-white/5 border-y border-white/5 text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Ready to Build Something Intelligent?</h2>
        <a href="/contact" className="inline-block px-10 py-5 rounded-full bg-white text-black font-semibold text-lg hover:scale-105 transition-transform">
          Start Your Project
        </a>
      </section>
    </>
  );
}