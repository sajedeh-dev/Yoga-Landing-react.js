import { BiTime } from "react-icons/bi";
import { BsStack } from "react-icons/bs";
import { FiSettings } from "react-icons/fi";
import { HiLightBulb } from "react-icons/hi";

function ServicesSection() {
  const services = [
    {
      icon: <BsStack className="w-8 h-8 text-indigo-600" />,
      title: "Yoga & Mindfulness",
      description: "Learn techniques to calm the mind, improve focus, and cultivate inner peace.",
      link: "#learn-more",
    },
    {
      icon: <HiLightBulb className="w-8 h-8 text-amber-400" />,
      title: "Breath & Meditation",
      description: "Master breathing exercises to energize your body and release stress.",
      link: "#learn-more",
    },
    {
      icon: <FiSettings className="w-8 h-8 text-red-400" />,
      title: "Yoga for Everyone",
      description: "Classes for every level, from your very first pose to advanced practice.",
      link: "#learn-more",
    },
    {
      icon: <BiTime className="w-8 h-8 text-cyan-400" />,
      title: "Flexible Scheduling",
      description: "Join live classes or practice on demand, whenever it suits you.",
      link: "#learn-more",
    },
  ];
  return (
    <section id="services" name="services" className="py-20 container mx-auto sm:px-6 px-4 lg:px-8">
      <div className=" flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24 ">
        {/* header */}
        <div className=" md:w-1/3 w-full ">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 md:w-4/5 ">
            Future of wellness with Yoga{" "}
          </h2>
          <p className="text-gray-600 text-lg mb-4 md:w-4/5">
           Discover your goals, measure your progress, and overcome obstacles on your journey to balance.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center  ">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-600  "></div>
              </div>
              <span className="text-gray-600">Certified, experienced instructors</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center  ">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-600  "></div>
              </div>
              <span className="text-gray-600">Personal plans for your goals</span>
            </div>
          </div>
          <button className="mt-8 bg-[#FF862F] text-white px-8 py-3 cursor-pointer rounded-full hover:bg-orange-500 transition-colors">
            Get started
          </button>
        </div>

        {/* service Card */}
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-8">
            {
                services.map((service , index) =>(
                    <div key={index} className="bg-white max-w-72 cursor-pointer rounded-2xl p-6 hover:shadow-xl transition-all duration-100 hover:scale-105">
                        <div className="mb-4">{service.icon}</div>
                        <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                        <p className=" text-gray-600 mb-4 ">{service.description}</p>
                        <a className="text-[#FF862F] font-medium hover:text-[#FF862F] transition-colors" href={service.link}>LEARN MORE</a>
                    </div>
                ))
            }
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
