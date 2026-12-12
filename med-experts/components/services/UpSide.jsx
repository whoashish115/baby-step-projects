import React from 'react'
import {TitleAndDescription} from '../'

const UpSide = () => {
  return (
    <div className="flex flex-wrap sm:mb-4 md:mb-8 px-4">
        <div className="flex-[50%]">
          <h3 className="text-xl md:text-2xl font-semibold tracking-wider !leading-tight">
            Our{" "}
            <span className="text-primary-main uppercase font-bold">
              Services
            </span>{" "}
            in details
          </h3>
          <div className="h-[6px] bg-primary-main w-[100px] my-4" />
          <p className="leading-relaxed text-sm md:text-base">
          You&apos;ll find a comprehensive array of physiotherapy solutions designed to address a wide range of physical health needs. 
          We&apos;re committed to delivering the highest quality care to support your journey toward optimal physical health.
          </p>
      </div>
        </div>
  )
}

export default UpSide