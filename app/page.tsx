export default function Home() {
  return (
    <main className="bg-gradient-to-b from-black to-gray-900 text-white min-h-screen">

      {/* HERO SECTION */}
      <section className="text-center py-28 px-6">
        <h1 className="text-6xl font-bold mb-6 tracking-wide">
          BlueLayer Cloud
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Premium Salesforce CRM Consulting, Licensing & Dedicated Support Services.
          Helping Indian businesses scale smarter with enterprise-grade CRM solutions.
        </p>

        <div className="mt-10">
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-2xl text-lg transition"
          >
            Book Free Consultation
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 text-center bg-gray-900">
        <h2 className="text-4xl font-semibold mb-8">About BlueLayer Cloud</h2>
        <p className="max-w-3xl mx-auto text-gray-300 leading-relaxed">
          BlueLayer Cloud is a Salesforce-focused consulting company based in India.
          With strong cloud infrastructure experience, we deliver cost-efficient
          CRM implementation, automation, customization, and long-term support.
          Our mission is to provide enterprise-level CRM solutions with local dedicated support.
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-semibold mb-14">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <div className="bg-gray-800 p-10 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">Salesforce Licensing</h3>
            <p className="text-gray-300">
              Guidance on selecting and purchasing Salesforce CRM licenses directly.
            </p>
          </div>

          <div className="bg-gray-800 p-10 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">CRM Implementation</h3>
            <p className="text-gray-300">
              End-to-end setup, workflow automation, integrations and customization.
            </p>
          </div>

          <div className="bg-gray-800 p-10 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">Dedicated Support</h3>
            <p className="text-gray-300">
              Ongoing optimization, user training, troubleshooting & performance tuning.
            </p>
          </div>

        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="bg-gray-900 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-8">Why Choose Us</h2>

        <div className="flex flex-wrap justify-center gap-8 text-gray-300 text-lg">
          <span>✔ Experienced Cloud Background</span>
          <span>✔ Cost-Effective Model</span>
          <span>✔ Indian-Based Support Team</span>
          <span>✔ Enterprise-Level Security</span>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 text-center">
        <h2 className="text-4xl font-semibold mb-10">Contact Us</h2>

        <div className="max-w-xl mx-auto bg-gray-800 p-10 rounded-3xl shadow-lg">
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-gray-700 text-white"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-gray-700 text-white"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full p-4 rounded-xl bg-gray-700 text-white"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl text-lg transition"
            >
              Submit Inquiry
            </button>
          </form>

          <div className="mt-8 text-gray-400 text-sm">
            <p>Email: prateeprai563@gmail.com</p>
            <p>Phone: +91 9120419673</p>
          </div>
        </div>
      </section>

      <footer className="bg-black py-6 text-center text-gray-500 text-sm">
        © 2026 BlueLayer Cloud. All rights reserved.
      </footer>

    </main>
  );
}