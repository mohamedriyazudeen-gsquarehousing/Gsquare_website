'use client'

import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

export default function ResetPasswordInput({label,placeholder}) {
  const[hide,setHide] = useState(true)
      const chngHide = () => {
          setHide( e => !e)
      }
  return (
    <>
    <div className={`password flex flex-col gap-1.5 text-[14px] 
     text-[#3F4A55] font-medium`}>
        <div className="flex justify-between">
            <label htmlFor="">{label}</label>
            {/* <CustomLink link={'/ForgotPassword'} value={'Forgot Password ?'}/> */}
        </div>
        <div className="border border-[#D4D6D9] rounded-lg p-0 flex justify-between pr-4 ">
            <input type={hide?'password':'text'} placeholder={placeholder}
            className={`border-none rounded-lg py-3.5 pl-4 w-full
            outline-none text-[#7D8992] font-normal`}/>
            <button className='bg-none border-none' onClick={chngHide} >
            {hide? <EyeOff className="text-[#656C78]"/>:<Eye className="text-[#656C78]" />}
            </button>
        </div>
      </div>
    </>
  )
}

