import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";

export default function HeroSection() {
  return (
    <>
      <div className="relative overflow-hidden grid grid-cols-1 md:grid-cols-2 mx-4 p-2 gap-3">
        <div className=" p-3 mx-5 my-5 md:translate-y-6">
          <p className="text-blue-500">Hi , I am</p>
          <h3 className="font-bold text-4xl mb-2">Ahmed Fawzy</h3>
          <h3 className="font-bold text-3xl">
            <span className="text-blue-500">Front-End</span> Developer
          </h3>

          <p className=" my-5 text-gray-600 w-full lg:w-[60%]">
            I build modern, responsive and user-friendly web application using
            React.js
          </p>

          <div className="flex gap-3 my-5 w-full">
            <a href="#projects" className="flex-1 md:flex-none">
              <button className="p-2.5 w-full   whitespace-nowrap  bg-blue-500 rounded text-white cursor-pointer">
                View My Work
              </button>
            </a>

            <a href="#contact" className="flex-1 md:flex-none">
              <button className=" w-full p-2.5 border whitespace-nowrap border-blue-500 rounded text-black cursor-pointer">
                Contact Me{" "}
              </button>
            </a>
          </div>

          <div className="flex gap-9 my-8 md:my-5 justify-center md:justify-start relative z-10">
            <FaGithub size={20} />
            <FaLinkedin size={20} />
            <FaTwitter size={20} />
            <FaMessage size={20} />
          </div>

          <div>
            <button className="w-full md:w-auto relative z-10">
              <a
                href="/Ahmed_Fawzy_Frontend_Developer_CV_Final (1).pdf"
                download
                className="inline-block py-2 px-5 bg-blue-500 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg"
              >
                Download CV
              </a>
            </button>
          </div>
        </div>

        <div className="relative p-3 flex justify-center items-center">
          {/* الدائرة الأولى */}
          <div className="absolute w-[420px] h-[420px] bg-blue-100 rounded-full left-[-150px] bottom-[-150px] md:hidden lg:block"></div>

          {/* الدائرة الثانية */}
          <div className="absolute w-[300px] h-[300px] bg-blue-100 rounded-full right-[-100px] top-[-100px]"></div>

          {/* الصورة */}
          <div className="w-full max-w-[400px] z-10">
            <img
              src="/assets/WhatsApp Image 2026-08-27 at 2.37.05 PM.jpeg"
              className="w-full h-[450px] object-cover rounded-3xl rounded-full"
              alt="Ahmed Fawzy"
            />
          </div>
        </div>
      </div>
    </>
  );
}
