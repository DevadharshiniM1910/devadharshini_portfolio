export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-sky-400"
        >
          Devadharshini
        </a>

        {/* Navigation */}
        <nav>
          <ul className="hidden md:flex gap-8 text-slate-300">

            <li>
              <a
                href="#home"
                className="hover:text-sky-400 transition duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="hover:text-sky-400 transition duration-300"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#skills"
                className="hover:text-sky-400 transition duration-300"
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#experience"
                className="hover:text-sky-400 transition duration-300"
              >
                Experience
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="hover:text-sky-400 transition duration-300"
              >
                Contact
              </a>
            </li>

          </ul>
        </nav>

      </div>
    </header>
  );
}