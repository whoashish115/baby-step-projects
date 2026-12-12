import React from "react";

const UpSide = () => {
  return (
    <div className="flex flex-wrap mb-12 px-2">
      <div className="flex-[50%]">
        <h3 className="text-xl md:text-2xl font-semibold tracking-wider !leading-tight">
          Frequently asked{" "}
          <span className="text-primary-main uppercase font-bold">
            questions
          </span>{" "}
        </h3>
        <div className="h-[6px] bg-primary-main w-[100px] my-4" />
        <p className="leading-normal text-sm md:text-base">
        Find swift answers to common inquiries regarding our physiotherapy services. Explore our FAQs to get the information you need.
        </p>
      </div>
    </div>
  );
};

export default UpSide;
