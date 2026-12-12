import React from "react";
import { HiCheckCircle } from "react-icons/hi";
import { global, services, timetable } from "../../data/global";

const Skills = () => {
  return (
    <>
      <div className="flex flex-wrap mb-8 px-4">
        <div className="flex-[50%]">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-wider !leading-tight">
            My Skills
          </h3>
          <div className="h-[6px] bg-primary-main w-[100px] my-4" />
        </div>
      </div>

      <div className="flex flex-wrap px-4 md:space-y-0 space-y-8">
        <div className="flex-[100%] md:flex-[40%] md:pr-16">
          <h3 className="text-lg md:text-xl tracking-wider !leading-tight mb-3">
            A Bit about me
          </h3>
          <p className="text-sm md:text-base opacity-90 !leading-relaxed">
          Dr. suman stands as an exceptional physiotherapy professional who embodies the pinnacle of expertise and unwavering dedication to patient care. With a track record of delivering unparalleled results, Aman's commitment to the holistic well-being of his patients transcends the conventional boundaries of healthcare. He seamlessly blends cutting-edge techniques with a profound understanding of the human body, ensuring the highest standard of therapeutic interventions for each individual under his care.
          </p>
        </div>

        <div className="flex-[100%] md:flex-[30%] md:pr-16">
          <div className="skill-list">
            <h3 className="text-lg md:text-xl tracking-wider !leading-tight mb-3">
              Expertise area
            </h3>
            <ul className="department-service">
              {services.map((s, i) => (
                <li key={i} className="flex items-center py-1 md:py-1.5 opacity-90">
                  <HiCheckCircle className="w-[24px] h-[24px] mr-2 text-primary-main" />
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex-[100%] md:flex-[20%] ">
          <h3 className="text-lg md:text-xl tracking-wider !leading-tight mb-3">
            Make Appoinment
          </h3>
          <ul className="list-unstyled text-lg md:text-base md:opacity-90">
            {Object.keys(timetable).map((key, i) => (
              <li key={i} className="flex justify-between items-center">
                <span className="opacity-90 text-sm sm:text-base font-medium">{key}</span>
                <span className="opacity-90 text-sm sm:text-base ">{timetable[key]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <h6 className="text-lg md:text-xl tracking-wider !leading-tight mb-3">Need Help?</h6>
            <p className=" opacity-100"> Call Us On <span className="text-primary-main font-bold"> {global.phone}</span></p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Skills;
