import { BsFillRocketTakeoffFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import {
  FaClock,
  FaFolder,
  FaGraduationCap,
  FaLocationDot,
} from "react-icons/fa6";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { MdEmail } from "react-icons/md";

export default function AboutSection() {
  const cards = [
    {
      icons: <FaFolder size={30}/>,
      number: 3,
      acheive: "Projects Completed",
    },
    {
      icons: <FaGraduationCap size={30}/>,
      number: 1,
      acheive: "Years Learning",
    },
    {
      icons: <FaClock size={30}/>,
      number: 100,
      acheive: "Hours Code",
    },
    {
      icons: <BsFillRocketTakeoffFill size={30}/>,
      number: "Always",
      acheive: "Learning",
    },
  ];
  return (
    <>
      <div className="grid grid-cols-12 md:mx-10 mx-5  my-3 gap-5" id="about">
        <div className="col-span-12 md:col-span-6 lg:col-span-5">
          <div className="text-2xl my-2 text-blue-600 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            About Me
          </div>

          <div className="border-b-2 border-blue-500 my-3"></div>
          <h2 className="text-3xl font-bold">Get To Know Me</h2>
          <p className="text-xl my-3">
            Iam a passionate Front-End Developer who loves building clean,
            responsive and user-friendly web applications, i enjoy turning ideas
            into real projects and constantly learning new technologies
          </p>

          <div className="">
            <div className="flex flex-col gap-3">
              <div className="flex  items-center gap-3 ">
                <CgProfile size={22} className="text-blue-600" />
                <p className="text-xl">Name: Ahmed Fawzy</p>
              </div>
              <div className="flex items-center gap-3">
                <LiaBirthdayCakeSolid size={22} className="text-blue-600" />
                <p className="text-xl">Age: 20</p>
              </div>
              <div className="flex items-center gap-3">
                <FaLocationDot size={22} className="text-blue-600" />
                <p className="text-xl">From: Faisal</p>
              </div>
              <div className="flex items-center gap-3">
                <MdEmail size={22} className="text-blue-600" />
                <p className="text-xl w-full">
                  Email: ahmedfawzy.aa.z@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-7 lg:my-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-10">
            {cards?.map((item) => (
              <div className="card-1 flex items-center gap-6 p-5 shadow-md md:mx-5">
                <div>
                  <p className="bg-blue-500 p-3 rounded text-white">
                    {item.icons}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-xl">{item.number}+</p>
                  <h2 className="text-xl">{item.acheive}</h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
