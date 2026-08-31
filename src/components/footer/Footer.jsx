import { CiLocationArrow1 } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  const contact = [
    {
      icone: <MdEmail size={25} />,
      content:"Email",
      other: "ahmedfawzy.aa.z@gmail.com",
    },
    {
      icone: <FaPhoneAlt size={25} />,
      content:"Phone",
      other: "01011713790",
    },
    {
      icone: <FaLocationDot size={25} />,
      content:"Location",
      other: "Egypt",
    },
  ];
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 mx-3 my-4" id="contact">
        <div className="mx-4 md:mx-0">
          <div className="flex items-center gap-2 my-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <h2 className="text-blue-600 text-2xl font-semibold">Contact</h2>
          </div>

          <h2 className="text-3xl font-bold">Get In Touch</h2>
          <p className="text-gray-500 text-xl md:w-[80%] lg:w-[70%] my-3">
            Iam Currently available freelance work. if you have a project in
            mind, feel free to contact me.
          </p>
        </div>

        <div className="flex flex-col gap-2 px-5 py-4">
          {contact?.map((item) => (
            <div className="flex items-center gap-5">
              <p className="text-blue-600">{item.icone}</p>
              <div>
                <p>{item.content}</p>
                <p>{item.other}</p>
              </div>
            </div>
          ))}
        </div>




        <div className="mx-10 flex flex-col gap-4">
          <form className="grid grid-cols-2 gap-3">
            <input type="text" placeholder="Your Name" className="p-2 border border-gray-400 rounded outline-0"/>
            <input type="email" placeholder="Your Email" className="p-2 border border-gray-400 rounded outline-0"/>
          </form>

          <textarea name="" id="" cols={20} rows={2} className="p-2 outline-0 border border-gray-400 rounded" placeholder="Your Message"></textarea>
          <div className="flex justify-center gap-2 items-center py-2 rounded my-2 text-white w-full bg-blue-600 cursor-pointer">
            <button className="cursor-pointer">
                Send Message 
            </button>
            <CiLocationArrow1 />
          </div>
        </div>
      </div>
    </>
  );
}
