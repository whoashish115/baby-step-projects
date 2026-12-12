import React from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaSkype,
  FaLinkedinIn,
  FaTwitch,
} from "react-icons/fa";
import {
  HiLocationMarker,
  HiPhone,
  HiOutlineClock,
} from "react-icons/hi";
import { global, socials } from "../../data/global";

const SubHeader = () => {
  return (
    <div className="hidden lg:flex py-0 px-0 lg:px-4 lg:py-3 text-text-main/75 dark:text-text-main/60 opacity-0 pointer-events-none bg-background-paper lg:pointer-events-auto lg:border-b-2 border-text-main/10 lg:opacity-100 items-center justify-center">
      <div className="max-w-[1140px] flex flex-grow justify-between items-center px-4">
          <div className=" border-r-2 capitalize border-text-main/20 text-xs font-medium flex items-center h-full mr-5 pr-5 ">
            <HiLocationMarker className="w-[20px] h-[20px] mr-1.5 text-primary-main" />
            {global.address}
          </div>

          <div className="capitalize whitespace-nowrap border-r-2 border-text-main/20 text-xs font-medium flex items-center h-full  mr-5 pr-5 ">
            <HiPhone className="w-[20px] h-[20px] mr-1.5 text-primary-main" />
            {global.phone}
          </div>

          <div className="capitalize text-xs font-medium flex items-center h-full">
            <HiOutlineClock className="w-[20px] h-[20px] mr-1.5 text-primary-main" />
            {global.timing}
          </div>
      </div>
    </div>
  );
};

export default SubHeader;
