'use client'
import { FormHeading } from '@/app/Login/components/FormHeading'
import SideImage from '@/app/Login/components/SideImage'
import React, { useState } from 'react'
import { FormBody } from '../component/FormBody'

function Container() {
    const [state,chngState] = useState(false)
    const Data = {
        step1:{
            head : "Forgot your Password?",
            para :  "Enter your registered email to reset your password"
        },
        step2:{
            head : "Verification Code",
            para :  "A Verification code will be sent to your registered Email ID"
        },
        step3:{
            head : "Reset Password",
            para :  "Enter your new password here"
        }
    }
  return (
    <div className="relative z-10 w-[83%] h-[80%]   p-6 rounded-2xl
       bg-white flex gap-4  shadow-xl text-black">
        {/* Image part */}
        <SideImage/>
        {/* Form part */}
        <FormBody/>
      </div>
  )
}

export default Container