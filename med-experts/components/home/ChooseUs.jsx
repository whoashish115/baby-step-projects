import React from 'react'
import { HiCheck } from 'react-icons/hi2'
import { features } from '../../data/global'

const ChooseUs = () => {
  return (
    <div className="flex flex-wrap">
      <div className="flex w-full flex-col px-4 mb-20 flex-wrap items-start justify-center text-center">
        <h1 className="text-3xl md:text-4xl mx-auto mb-4 !leading-tight font-semibold tracking-widest">
          Why <span className="text-primary-main font-bold uppercase">Choose</span> Us
        </h1>
        <p className="mx-auto leading-relaxed text-sm md:text-base lg:max-w-[60%]">
          You can witness the transformative progress of our patients and gain a glimpse into the welcoming environment we've created for their rehabilitation journey. These images capture the essence of our commitment to your health and well-being.
        </p>
      </div>
      <div className=' sm:px-4 grid lg:grid-cols-2 gap-4'>
        {features.map((f,i)=>(
          <div key={i} className="flex mx-auto mb-4 px-4 sm:flex-row flex-col">
          <div className="sm:w-20 sm:h-20  text-5xl h-20 w-20 sm:mr-6 border-2 border-primary-main inline-flex items-center justify-center rounded-full bg-background-paper text-primary-main flex-shrink-0">
            {f.icon}
          </div>
          <div className="flex-grow mt-6 sm:mt-0">
            <h2 className="font-bold text-lg lg:text-xl title-font mb-2">{f.name}</h2>
            <p className="leading-relaxed text-base">{f.description}</p>
          </div>
        </div>
          ))}
      </div>
    </div>
  )
}

export default ChooseUs