import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="flex justify-between items-center mx-4 md:mx-8 py-3">
        {/* Logo */}
        <a
          href="#home"
          className="w-16 md:w-20 transition-transform duration-300 hover:scale-110"
        >
          <img src="/assets/AF-logo-matching-vector.svg" alt="AF Logo" />
        </a>

        {/* Desktop Navbar */}
        <nav className="hidden md:block">
          <ul className="flex gap-7 font-semibold text-lg">
            <li className="relative group">
              <a
                href="#home"
                className="text-gray-700 transition-colors duration-300 group-hover:text-blue-600"
              >
                Home
              </a>
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="relative group">
              <a
                href="#about"
                className="text-gray-700 transition-colors duration-300 group-hover:text-blue-600"
              >
                About
              </a>
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="relative group">
              <a
                href="#skills"
                className="text-gray-700 transition-colors duration-300 group-hover:text-blue-600"
              >
                Skills
              </a>
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="relative group">
              <a
                href="#projects"
                className="text-gray-700 transition-colors duration-300 group-hover:text-blue-600"
              >
                Projects
              </a>
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="relative group">
              <a
                href="#contact"
                className="text-gray-700 transition-colors duration-300 group-hover:text-blue-600"
              >
                Contact me
              </a>
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>
        </nav>

        {/* Download CV */}
        <a
          href="/Ahmed_Fawzy_Frontend_Developer_CV_Final (3).pdf"
          download
          className="hidden md:block py-2 px-5 bg-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg"
        >
          Download CV
        </a>

        {/* Mobile Icon */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden transition-transform duration-300 hover:scale-110"
        >
          {open ? <FaXmark size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-6 pb-5">
          <ul className="flex flex-col items-center gap-5 pt-3 font-semibold text-lg">
            <li>
              <a
                href="#home"
                onClick={() => setOpen(false)}
                className="hover:text-blue-600 transition-colors"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setOpen(false)}
                className="hover:text-blue-600 transition-colors"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#skills"
                onClick={() => setOpen(false)}
                className="hover:text-blue-600 transition-colors"
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#projects"
                onClick={() => setOpen(false)}
                className="hover:text-blue-600 transition-colors"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="hover:text-blue-600 transition-colors"
              >
                Contact me
              </a>
            </li>
          </ul>

          <div className="flex justify-center mt-5">
            <a
              href="Ahmed_Fawzy_Frontend_Developer_CV_Final (1) (5).pdf"
              download
              className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg"
            >
              Download CV
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
