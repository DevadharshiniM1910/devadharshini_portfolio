export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-24 px-8"
    >
        <section id="contact" className="..."></section>
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold text-sky-400 mb-6">
          Let's Connect
        </h2>

        <p className="text-slate-300 text-lg mb-14">
          Feel free to reach out for Azure Data Engineering opportunities,
          collaborations and professional networking.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Email */}
          <a
            href="mailto:devadharshinim1910@gmail.com"
            className="bg-slate-800 rounded-2xl p-8 hover:bg-sky-600 transition duration-300"
          >
            <div className="text-5xl mb-4">📧</div>

            <h3 className="text-xl font-bold mb-2">
              Email
            </h3>

            <p className="text-sm break-all">
              devadharshinim1910@gmail.com
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/devadharshini1910"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-800 rounded-2xl p-8 hover:bg-sky-600 transition duration-300"
          >
            <div className="text-5xl mb-4">💼</div>

            <h3 className="text-xl font-bold mb-2">
              LinkedIn
            </h3>

            <p className="text-sm">
              View Profile
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/DevadharshiniM1910"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-800 rounded-2xl p-8 hover:bg-sky-600 transition duration-300"
          >
            <div className="text-5xl mb-4">💻</div>

            <h3 className="text-xl font-bold mb-2">
              GitHub
            </h3>

            <p className="text-sm">
              DevadharshiniM1910
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:+917448463100"
            className="bg-slate-800 rounded-2xl p-8 hover:bg-sky-600 transition duration-300"
          >
            <div className="text-5xl mb-4">📱</div>

            <h3 className="text-xl font-bold mb-2">
              Contact
            </h3>

            <p className="text-sm">
              +91 74484 63100
            </p>
          </a>

        </div>

        <a
          href="/resume.pdf"
          className="inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl mt-14 text-lg font-semibold transition duration-300"
        >
          ⬇️ Download Resume
        </a>

      </div>
    </section>
  );
}