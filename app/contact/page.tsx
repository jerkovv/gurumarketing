export default function Contact() {
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-6">
      <h1 className="text-6xl font-bold tracking-tighter mb-6">Let's Talk</h1>
      <p className="text-xl text-gray-400 mb-12">Tell us about your project and we'll get back to you within 24 hours.</p>
      
      <form className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
            <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Project Description</label>
          <textarea rows={6} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent"></textarea>
        </div>
        <button type="button" className="w-full py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
          Send Message
        </button>
      </form>
    </div>
  );
}