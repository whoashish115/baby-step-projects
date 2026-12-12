import React from "react";
import { global } from "../../data/global";

const UpSide = () => {
  return (
    <>
      <div className="flex flex-wrap mb-12 px-2">
        <div className="flex-[50%]">
          <h3 className="text-xl md:text-2xl font-semibold tracking-wider !leading-tight">
            Our{" "}
            <span className="text-primary-main uppercase font-bold">
              Location
            </span>{" "}
            on map
          </h3>
          <div className="h-[6px] bg-primary-main w-[100px] my-4" />
          <p className="leading-relaxed text-sm md:text-base">
          We invite you to get in touch with our distinguished physiotherapy team through our dedicated contact channels. Whether you seek answers to your inquiries, appointment scheduling, or require personalized assistance, rest assured that your needs will be met with the utmost professionalism and efficiency. Your journey to optimal health starts with a simple conversation; let us be your trusted partner in achieving your wellness goals.
          </p>
        </div>
      </div>

      <div className="px-2">
        <iframe
        src={global.location}
          width={800}
          height={600}
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full rounded-lg"
        ></iframe>
      </div>
    </>
  );
};

export default UpSide;
