'use client'
import Link from "next/link"
import { Phone } from "lucide-react"
import { useState } from "react"
import { NumberInput } from "@/app/components/Inputs/NumberInput"
import { Input } from "@/app/components/Inputs/Input"
import BlueButton from "@/app/components/buttons/BlueButton"
import TextWithLink from "@/app/Login/components/sub_components/TextWithLink"
import OtpForm from "./Otp/OtpForm"
import Step1Form from "./step1/Step1Form"
import ResetPassword from "./reset_passowrd/ResetPassword"
import PasswordCreated from "./completed/PasswordCreated"
import { FormHeading } from "@/app/Login/components/FormHeading"

export const FormBody = () => {

    // const [field,chngField] = useState(false)
    // const changFieldFunc = () => {
    //     chngField(e => !e)
    //     console.log(field);
    // }
    const [state,chngState] = useState('step1')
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
            },
            step4:{
                head : 'Password Created',
                para : 'Your password has been reset!'
            }
        }
        const steps = {
            step1 : <Step1Form chngState={chngState} />,
            step2 : <OtpForm chngState={chngState}/>,
            step3 : <ResetPassword chngState={chngState}/>,
            step4 : <PasswordCreated chngState={chngState}/>
        }
    const nextStep = () => {
        chngState( e=> !e)
    }
    console.log(state);
    
    return(<>
        <div className="flex flex-col pt-4  text-custom
        xl:px-10 px-6 py-4 md:w-1/2 w-fit ">
            <FormHeading 
            heading={Data[state].head}
            para={Data[state].para}/>
            <div className="form_body flex flex-col gap-10  ">
                        {steps[state] || steps.step1}
                </div>
                <p className="text-[#7C8B9F] text-[12px] font-normal mt-auto
        w-full text-center font-manrope">© 2025 G Square Network Pvt. Ltd. All rights reserved. | T&C apply</p>
        </div>
    </>)
}

                