import React from "react";
import { HiQuestionMarkCircle } from "react-icons/hi";
import { faqs } from "../../data/global";

const DownSide = () => {
  return (
    <div className="grid md:mt-8 text-left gap-8 md:grid-cols-2 px-2">
      {faqs.map(({ question, answer }, i) => (
        <div
          key={i}
          className="border-2 border-text-main/10 text-sm md:text-base rounded-xl bg-text-main/5 p-5"
        >
          <h3 className="flex mb-4 text-lg font-semibold capitalize">
            <HiQuestionMarkCircle className="w-[26px] h-[26px] mr-1 mb-1 inline" />
            <div className="flex-shrink max-w-[80%]">{question}</div>
          </h3>
          <p className="font-normal">{answer}</p>
        </div>
      ))}
    </div>
  );
};

export default DownSide;
