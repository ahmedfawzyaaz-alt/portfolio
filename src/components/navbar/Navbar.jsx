import { useState } from "react";
import { FaBars } from "react-icons/fa";

export default function Navbar() {
    const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="flex justify-between mx-8 items-center my-3">
        <div className="w-20">
          <img src="./public/assets/AF-logo-matching-vector.svg" alt="" />
        </div>

        <nav>
          <ul>
            <li className="md:flex hidden gap-6 font-semibold text-xl">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact me</a>
            </li>
          </ul>
        </nav>

        <div>
          <button className="py-2 px-4 bg-[#0000ff9b] text-white rounded my-2 cursor-pointer hidden md:block">
            Download CV
          </button>
        </div>

        <div className="md:hidden ">
          <FaBars size={30} onClick={() => setOpen(!open)} />
        </div>
      </div>

      <div
        className={`overflow-hidden duration-500 transition-all bg-blue-500 text-white ${open ? "max-h-90" : "max-h-0"}`}
      >
        <nav>
          <ul>
            <li className="flex flex-col items-center md:hidden gap-4 my-2">
              <a href="">Home</a>
              <a href="">About</a>
              <a href="">Skills</a>
              <a href="">Projects</a>
            </li>
          </ul>
        </nav>

        <div className="flex justify-center my-2 ">
          <button className="py-2 px-5 bg-[#0000ff9b] text-white rounded my-2 cursor-pointer md:hidden flex">
            Download CV
          </button>
        </div>
      </div>
    </header>
  );
}
