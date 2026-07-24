import React from "react";
import { FaBullseye } from "react-icons/fa6";

const AboutProgress = () => {
  const data = [
    {
      id: 1,
      title: "Web Development",
      percentage: 90,
      icon: <FaBullseye size={30} className="text-white text-3xl" />,
    },
    {
      id: 2,
      title: "Mobile Development",
      percentage: 85,
      icon: <FaBullseye size={30} className="text-white text-3xl" />,
    },
    //  {
    //     id: 3,
    //     title: "UI/UX Design",
    //     percentage: 95,
    //     icon:<FaBullseye size={30} className="text-white text-3xl"/>
    // },
    //  {
    //     id: 4,
    //     title: "Web Development",
    //     percentage: 90,
    //     icon:<FaBullseye size={30} className="text-white text-3xl"/>
    // },
  ];

  return (
    <div className="space-y-8 py-6 md:py-10">
      {data.map((item, idx) => (
        <div
          key={item.id}
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay={450 + (idx + 1) * 150}
          className="flex items-center gap-6 bg-white rounded-xl shadow-md p-6"
        >
          <div className="bg-[#b58b58] p-5 rounded-md flex items-center justify-center  text-3xl">
            {item.icon}
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="text-lg font-semibold text-gray-800">
                {item.percentage}%
              </p>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 overflow-hidden">
              <div
                className="bg-[#b58b58] h-2.5 rounded-full"
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AboutProgress;
