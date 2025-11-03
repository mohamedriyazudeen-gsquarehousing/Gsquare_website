import React from 'react'
import SideImage from '../components/SideImage'
import { FormHeading } from '../components/FormHeading'
import { FormBody } from '../components/FormBody'

function FormContainer() {
  return (
    <div className="relative z-10 p-6 rounded-2xl
     w-fit md:w-[83%]
       bg-white flex gap-4 border border-white shadow-xl text-black">
        {/* Image part */}
        <SideImage/>
        {/* Form part */}
        <div className="flex flex-col justify-center 
        xl:px-10 px-6 py-4 md:w-1/2 w-fit">
          <FormHeading />
          <FormBody />
        </div>
      </div>
  )
}

export default FormContainer