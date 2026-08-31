import { FaGithub } from "react-icons/fa";
import { TbLivePhotoFilled } from "react-icons/tb";

export default function Projects() {
  const cards = [
    {
      image: "/assets/Book shop.png",
      title: "Book Shop",
      description:
        "A modern and responsive online bookstore built with React.js. The website allows users to browse and search for books, filter products by category, view detailed book information, and manage their shopping experience through a cart and wishlist.",
      Technology: ["React.js", "React Query", "Tailwind CSS",],
      live: "https://book-shop-lovat-rho.vercel.app/",
      gitHub: "https://github.com/ahmedfawzyaaz-alt",
    },
    {
      image: "/assets/to-do.png",
      title: "To-Do list App",
      description:
        "A responsive and interactive To-Do List application built with HTML, CSS, and JavaScript. The project allows users to easily manage their daily tasks by adding, editing, deleting, and completing tasks.",
      Technology: ["HTML", "Tailwind CSS"],
      live: "https://to-do-list-vert-zeta-14.vercel.app/",
      gitHub: "https://github.com/ahmedfawzyaaz-alt",
    },
    {
      image: "/assets/portfolio.png",
      title: "Portfolio Website",
      description:
        " A modern and responsive personal portfolio website built with React.js and Tailwind CSS. The website showcases my skills, projects, experience, and personal information in a clean and user-friendly interface.",
      Technology: ["React.js", "Tailwind"],
      live:"https://portfolio-seven-tawny-41.vercel.app/",
      gitHub: "https://github.com/ahmedfawzyaaz-alt",
    },
  ];
  return (
    <>
      <div id="projects">
        <div className="text-center">
          {/* Title */}
          <div className="flex justify-center items-center gap-2 my-3">
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>
            <p className="font-semibold text-2xl text-blue-600">Projects</p>
          </div>

          <h2 className="text-4xl font-semibold">My Recent Projects</h2>

          <div className="w-14 h-1 bg-blue-500 mx-auto my-3 rounded"></div>
        </div>

        <div className="grid grid-cols-12 gap-3">
          {cards?.map((item) => (
            <div className="col-span-12 md:col-span-6 lg:col-span-4 my-5">
              <div className="card shadow-md shadow-blue-200 p-2 my-2 rounded h-full mx-2">
                <div className="h-[300px] ">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col flex-1">
                  <h2 className="text-2xl">{item.title}</h2>
                  <p className="my-3 text-gray-500 h-[100px]">{item.description}</p>
                  <div className="flex  gap-3 min-h-[60px] items-center w-full">
                    {item.Technology.map((tech) => (
                      <div
                        key={tech}
                        className="px-3 py-1 rounded border md:mt-0  whitespace-nowrap mt-10  border-gray-400 "
                      >
                        <p className="text-blue-500">{tech}</p>
                      </div>
                    ))}
                  </div>           

                  <div className="flex justify-between mx-5 gap-5 whitespace-nowrap mt-5 md:mt-0">
                    <a
                      className="py-1 px-6 cursor-pointer border border-blue-500 rounded flex items-center gap-3 flex-1 justify-center"
                      href={item.live}
                    >
                      Live Demo <TbLivePhotoFilled />
                    </a>
                    <a
                      className="py-1 px-6 cursor-pointer border border-black rounded flex items-center gap-3 flex-1 justify-center"
                      href={item.gitHub}
                    >
                      GitHub
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
