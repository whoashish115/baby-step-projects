import React from "react";

const Qualification = () => {
  return (
    <>
        <div className="flex flex-wrap px-4">
          <div className="flex-[50%]">
            <h3 className="text-2xl md:text-3xl font-semibold tracking-wider !leading-tight">
              My <span className="uppercase text-primary-main font-bold">education</span> qualifications
            </h3>
            <div className="h-[6px] bg-primary-main w-[100px] my-4" />
          </div>
        </div>
        <div className="flex flex-wrap px-4">
          <div className="flex-[100%] md:flex-[50%] mb-4 mb-lg-0">
            <div className="mb-4 md:pr-8 pr-0 py-4">
              <span className="text-base md:text-lg !font-medium text-gray-500">
                Year(2018-2022){" "}
              </span>
              <h4 className="mt-2 mb-3 text-lg md:text-xl">
              BPT from CCS UNIVERSITY MEERUT
              </h4>
              <p className="text-sm md:text-base opacity-90 md:opacity-90 !leading-relaxed">
              The Bachelor of Physiotherapy (BPT) program at CCS University Meerut offers a comprehensive education in the field of physiotherapy, equipping students with the knowledge and skills to promote physical well-being and rehabilitation. With a focus on clinical training and theoretical foundations, this program prepares students for a rewarding career in healthcare.
              </p>
            </div>
            <div className="md:pr-8 pr-0 py-4">
              <h4 className="mt-2 mb-3 text-lg md:text-xl">
              WORKED WITH PARALYMPIC TEAM INDIA
              </h4>
              <p className="text-sm md:text-base opacity-90 md:opacity-90 !leading-relaxed">
              Working with Paralympic Team India was an inspiring journey that allowed me to witness the incredible courage and determination of the athletes. It was a privilege to provide specialized physiotherapy support, helping them overcome challenges and achieve their best on the international stage.
              </p>
            </div>
          </div>
          <div className="flex-[100%] md:flex-[50%]">
            <div className="md:pr-8 pr-0 py-4">
              <h4 className="mt-2 mb-3 text-lg md:text-xl">
              CERTIFIED BY IAMD SOLAN
              </h4>
              <p className="text-sm md:text-base opacity-90 md:opacity-90 !leading-relaxed">
              I am proudly certified by IAMD Solan, which signifies my dedication to maintaining the highest standards of professionalism and expertise in my field. This certification reflects my commitment to delivering top-quality care to my patients.
              </p>
            </div>
          </div>
        </div>
    </>
  );
};

export default Qualification;
