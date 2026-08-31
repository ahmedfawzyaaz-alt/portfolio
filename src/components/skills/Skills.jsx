import {
  FaBootstrap,
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaReact,
} from "react-icons/fa";
import {
  SiFigma,
  SiGithub,
  SiReactquery,
  SiStrapi,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import { TbApiApp } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export default function Skills() {
  const frontend = [
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "React.js", icon: <FaReact /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Bootstrap", icon: <FaBootstrap /> },
  ];

  const tools = [
    { name: "Git", icon: <FaGitAlt /> },
    { name: "GitHub", icon: <SiGithub /> },
    { name: "VS Code", icon: <VscVscode /> },
    { name: "Vite", icon: <SiVite /> },
    { name: "Figma", icon: <SiFigma /> },
  ];

  const others = [
    { name: "React Query", icon: <SiReactquery /> },
    { name: "Strapi", icon: <SiStrapi /> },
    { name: "Rest API", icon: <TbApiApp /> },
  ];

  return (
    <> 
      <div id="skills">
        <div className="text-center">
          {/* Title */}
          <div className="flex justify-center items-center gap-2 my-3">
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>
            <p className="font-semibold text-2xl text-blue-600">Skills</p>
          </div>

          <h2 className="text-4xl font-semibold">My Technical Skills</h2>

          <div className="w-14 h-1 bg-blue-500 mx-auto my-3 rounded"></div>
        </div>

        {/* Skills */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/*Front-End */}
          <div className="p-3 border-b md:border-b-0 md:border-r-2 mx-3 md:mx-0 my-4">
            <h3 className="text-blue-500 font-bold mb-5 text-xl">Front-End</h3>

            <div className="grid grid-cols-3 gap-4">
              {frontend?.map((item) => (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-center">
                    <p className="text-3xl">{item.icon}</p>
                  </div>

                  <p className="text-center">{item.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="border-b md:border-b-0 md:border-r-2 my-2 mx-3 md:mx-0">
            <h3 className="text-blue-500 font-bold p-3">Tools</h3>

            <div className="grid grid-cols-3 gap-4 my-3">
              {tools?.map((item) => (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-center">
                    <p className="text-3xl">{item.icon}</p>
                  </div>

                  <p className="text-center">{item.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* other */}

          <div className="p-3 border-b mx-3 md:border-b-0">
            <h2 className="text-blue-500 font-bold">Other</h2>

            <div className="flex justify-between my-3">
              {others?.map((item) => (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-center">
                    <p className="text-3xl">{item.icon}</p>
                  </div>

                  <p className="text-center">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
