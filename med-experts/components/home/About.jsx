import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowLongRight } from "react-icons/hi2";

const About = () => {
  return (
    <>
      <div className="flex flex-wrap items-center">
        <div className="w-full max-w-[100%] md:max-w-[33.33%] flex md:flex-col">
          <div className="w-1/2 md:w-full relative min-h-[200px] sm:min-h-[250px] md:min-h-[350px]">
          <Image
            src="/images/about/1.jpg"
            alt="about"
            loading="lazy"
           fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="rounded-3xl md:w-full p-2 h-full flex-[50%] object-cover object-center"
            />
            </div>
          <div className="w-1/2 md:w-full relative min-h-[200px] sm:min-h-[250px] md:min-h-[350px]">
          <Image
            src="/images/about/2.jpg"
            alt="about"
            loading="lazy"
           fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="rounded-3xl mt-0 md:mt-2 md:w-full flex-[50%] p-2 h-full object-cover object-center"
          />
            </div>
        </div>

        <div className="w-full max-w-[100%] md:max-w-[33.33%] px-2 pt-2 md:pt-0">
        <div className="w-full relative min-h-[300px] md:min-h-[350px]">
          <Image
            src="/images/about/3.jpeg"
            alt="about"
            loading="lazy"
           fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="rounded-xl md:rounded-3xl w-full object-cover object-center"
          />
        </div>
        </div>

        <div className="w-full md:max-w-[33.33%] pt-8">
          <div className="pl-4 mt-4 mt-lg-0">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-wider !leading-tight">
              Personal care <br />&{" "}
              <span className="gradient-text font-bold uppercase">
                healthy
              </span>{" "}
              living
            </h2>
            <p className="mt-4 mb-8">
            At Med Experts, we're more than just experts in physical wellness; we're your dedicated partners in achieving your optimal health. Our passion lies in enhancing your well-being through tailored therapies and compassionate care. <br/><strong className="font-extrabold gradient-text cursor-default">GIVE IT A TRY</strong>
            </p>

            <Link href="/services">
              <button className="inline-flex items-center cursor-pointer group uppercase align-middle text-center transition-all dark:hover:text-white select-none whitespace-nowrap py-2 px-6 text-sm leading-normal no-underline rounded-full bg-text-main dark:bg-text-main/5 hover:bg-transparent border-2 border-text-main dark:border-text-main/10 dark:hover:bg-primary hover:gradient-text text-white outline-none font-bold">
                our services{" "}
                <HiOutlineArrowLongRight className="w-[18px] h-[18px] ml-2 group-hover:ml-4 transition-all" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
