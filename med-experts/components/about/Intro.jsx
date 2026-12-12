import React from "react";
import { HiOutlineArrowLongRight } from "react-icons/hi2";

import Link from "next/link";
import Image from "next/image";
import { socials } from "../../data/global";

const Intro = () => {
  
  return (
        <div className="flex flex-wrap">
          <div className="lg:flex-[33.33%] md:flex-[50%] flex-[100%] px-4 md:px-0">
            <div className="rounded-2xl overflow-hidden !leading-[0px] ">
              <Image
                src="/images/profile.png"
                width={400}
                height={800}
                alt="profile"
                loading="lazy"
                className="w-full "
              />
            </div>
            <div className="mt-6 text-center">
              <h4 className="mb-0 text-xl">Dr. Alak Kumar</h4>
              <p className="md:opacity-90 my-1 opacity-90">Med Experts Founder</p>
              <div className="flex justify-center flex-wrap items-center my-4">
                {socials.map(({ icon, url }, index) => (
                  <Link key={index} href={url}>
                    <div className="ml-2 p-1 cursor-pointer hover:text-primary-main transition-colors">
                      {icon}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:flex-[66.66%] md:flex-[50%] flex-[100%] px-4">
            <div className="mt-4 md:mt-0 md:ml-2 lg:ml-4 ">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-wider !leading-tight">
                Introducing to 
                <span className="text-primary-main font-bold uppercase">
                {' myself'}
              </span>
              </h2>
              <div className="divider my-4" />
              <p className="text-sm md:text-base mb-4 !leading-relaxed">
              I&apos;m <strong className="text-primary-main"> Dr. Suman Kumar Sharma</strong>, a <strong className="text-primary-main">SEASONED PHYSIOTHERAPY EXPERT</strong>. With a robust background in the field, I am deeply dedicated to aiding individuals in their recovery from injuries, pain management, and the optimization of their physical well-being. Over the years, I have diligently honed my skills and maintained my expertise in the latest therapeutic techniques. 
              </p>
              <p className="text-sm md:text-base mb-8 !leading-relaxed">
              My unwavering commitment to providing personalized care and empowering patients to lead healthier, more active lives is the cornerstone of my practice. I am here to serve as your trusted partner on your journey toward improved health and enhanced mobility.
              </p>
              <Link href="/appointment">
              <button className="inline-flex items-center cursor-pointer group uppercase align-middle text-center transition-all select-none whitespace-nowrap py-2 px-6 text-sm leading-normal no-underline rounded-full bg-text-main dark:bg-text-main/5 hover:bg-transparent border-2 border-text-main dark:border-text-main/10 dark:hover:bg-primary-main hover:text-text-main text-white outline-none font-bold">
                Make an appoinment
                <HiOutlineArrowLongRight className="w-[18px] h-[18px] ml-2 group-hover:ml-4 transition-all duration-100" />
              </button>
            </Link>
            </div>
          </div>
        </div>
  );
};

export default Intro;
