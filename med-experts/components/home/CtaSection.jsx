import React from "react";
import Image from "next/image";
import { Ticker, TitleAndDescription } from "../";
import { HiCheck } from "react-icons/hi";
import { tiles } from "../../data/global";

const CtaSection = () => {
  return (
    <div className="flex flex-col gap-8 md:gap-10 lg:gap-12">
      <div className="flex flex-wrap">
        <div className="flex flex-wrap px-4 mt-auto mb-auto lg:w-1/2 md:w-2/3 content-start md:pr-12 order-1 md:order-0 ">
          <div>
            <TitleAndDescription
              titleStart="we"
              titleHighlight="offer more"
              titleEnd="than you might imagine"
              description="Our comprehensive range of services goes beyond traditional treatments, encompassing innovative techniques, and a team of highly skilled professionals. Discover the full spectrum of care designed to elevate your physical well-being."
              left
            />
          </div>
          <div className="md:p-4 sm:w-1/2 w-1/2 p-2">
            <h2 className="font-medium text-primary-main text-3xl">
              <span className="text-primary-main">
                <Ticker count={4500} />
              </span>
              +
            </h2>
            <p className="leading-relaxed">Patients Treatments</p>
          </div>
          <div className="md:p-4 sm:w-1/2 w-1/2 p-2">
            <h2 className="font-medium text-primary-main text-3xl">
              <span className="text-primary-main">
                <Ticker count={41} />
              </span>
              +
            </h2>
            <p className="leading-relaxed">Physio therapy treatment</p>
          </div>
          <div className="md:p-4 sm:w-1/2 w-1/2 p-2">
            <h2 className="font-medium text-primary-main text-3xl">
              <span className="text-primary-main">
                <Ticker count={38} />
              </span>
              +
            </h2>
            <p className="leading-relaxed">Major Patient Treated </p>
          </div>
          <div className="md:p-4 sm:w-1/2 w-1/2 p-2">
            <h2 className="font-medium  text-3xl">
              <span className="text-primary-main">
                <Ticker count={17} />
              </span>
              +
            </h2>
            <p className="leading-relaxed">Achievements</p>
          </div>
        </div>
        <div className="lg:w-1/2 md:w-1/3 mb-8 overflow-hidden w-full order-0 mx-2 md:mx-0 md:order-1">
          <Image
            className="object-cover object-center w-full rounded-xl md:rounded-3xl  max-h-[550px] leading-[0px]"
            src="/images/cta.jpeg"
            width={600}
            height={400}
            alt="cta"
          />
        </div>

      </div>
      <div className=" sm:px-4 flex flex-col gap-4 lg:gap-6 mt-8">
        <h1 className={`  px-4 font-family  text-xl md:text-2xl mb-3 !leading-snug font-semibold`}>
        Get 100%   <span className="text-primary-main font-bold uppercase">Consultance</span> on Almost Anything At Very Low Cost
        </h1>
        <div className="flex  sm:px-4 flex-wrap">
          {tiles.map((t, i) => (
            <div key={i} className="p-4 lg:w-1/3 sm:w-1/2 w-full">
              <h2 className="font-bold title-font uppercase tracking-widest mb-4 text-sm text-left">{t.title}</h2>
              <div className="flex flex-col items-start text-left justify-center gap-1">
                {t.list.map((n, i) => (
                  <div key={i} className="flex items-start">
                    <div className="bg-background-paper border-2 border-primary-main/20 p-1 m-0.5 text-primary-main mr-2 rounded-full inline-flex items-center justify-center">
                      <HiCheck className="text-sm " />
                    </div>
                    <div>
                      {n}
                      </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CtaSection;
