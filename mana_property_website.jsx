export default function ManaPropertyWebsite() {
  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#2F3A3F]">
      {/* Header */}
      <header className="bg-[#F4F1EA] px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <img
                src="/logo.png"
                alt="Mana Property Trust Logo"
                className="h-16 w-auto"
              />
              <span className="text-sm tracking-wide text-[#4A555A] mt-2 font-medium">
                Building Stronger Communities Together
              </span>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            <a href="#about" className="hover:text-[#91A456] transition">About</a>
            <a href="#developments" className="hover:text-[#91A456] transition">Developments</a>
            <a href="#contact" className="hover:text-[#91A456] transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#91A456] to-[#768A49] text-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Building Stronger Communities Together
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-white/90">
              Quality Homes. Built for Life.
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Mana Property develops high-quality social housing designed to support families, strengthen communities, and provide long-term stability.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-[#2F3A3F] px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition font-semibold">
                Our Developments
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-[#2F3A3F] transition font-semibold">
                Get in Touch
              </button>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-4">Our Commitment</h3>
            <ul className="space-y-3 text-white/90">
              <li>• Healthy Homes compliant</li>
              <li>• Energy-efficient design</li>
              <li>• Community-focused planning</li>
              <li>• Long-term asset sustainability</li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-[#F4F1EA]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#2F3A3F]">About Mana Property</h2>
          <p className="text-lg text-[#4A555A] leading-relaxed">
            Mana Property focuses on delivering thoughtfully designed residential developments that prioritise warmth, comfort, and dignity. We work closely with planners, engineers, and community stakeholders to ensure every home meets modern standards while remaining practical and affordable.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 text-[#2F3A3F]">
            Designed for Real Living
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Healthy & Resilient",
                desc: "Well-insulated, ventilated homes designed for long-term comfort, energy efficiency, and everyday practicality."
              },
              {
                title: "Efficient & Sustainable",
                desc: "Energy-smart layouts and materials reduce long-term costs for tenants and improve environmental outcomes."
              },
              {
                title: "Community Focused",
                desc: "Carefully planned sites that encourage connection, safety, and shared community spaces."
              }
            ].map((item, index) => (
              <div key={index} className="bg-[#F4F1EA] p-10 rounded-2xl shadow-md hover:shadow-xl transition border border-[#E5E2DA]">
                <h3 className="text-xl font-semibold mb-4 text-[#2F3A3F]">{item.title}</h3>
                <p className="text-[#4A555A]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Highlight Section */}
      <section id="developments" className="py-24 px-6 bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src="/development.jpg"
              alt="Mana Property social housing development"
              className="w-full h-80 object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#2F3A3F]">
              Current Developments
            </h2>
            <p className="text-[#4A555A] mb-6">
              Our latest projects focus on delivering well-designed, low-maintenance homes that meet zoning requirements while prioritising healthy, resilient construction.
            </p>
            <button className="bg-[#2F3A3F] text-white px-6 py-3 rounded-2xl shadow-lg hover:bg-[#1F272B] transition font-semibold">
              View Project Details
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-[#2F3A3F] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Partner With Us</h2>
          <p className="text-white/80 mb-8">
            We collaborate with councils, investors, and community housing providers to deliver practical and impactful housing solutions.
          </p>
          <div className="bg-[#3A474C] p-10 rounded-2xl shadow-xl">
            <p className="mb-4">Email: beau@manapropertytrust.co.nz</p>
            <p>Location: New Zealand</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F272B] text-gray-400 py-10 text-center text-sm">
        <div className="flex flex-col items-center gap-4">
          <img
            src="/logo.png"
            alt="Mana Property Trust Logo"
            className="h-12 w-auto opacity-80"
          />
          <p>© {new Date().getFullYear()} Mana Property Trust. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
