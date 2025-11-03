'use client'
import { Input } from "../../components/Inputs/Input"
import { useState } from "react"
import { Password } from "../../components/Inputs/Password"
import { SolidButton } from "../../components/buttons/SolidButton"
import BlueButton from "../../components/buttons/BlueButton"
import TextWithLink from "./sub_components/TextWithLink"
import { NumberInput } from "@/app/components/Inputs/NumberInput"

export const FormBody = ({flag}) => {

    const [field,chngField] = useState(false)
    const [valid,chngValid] = useState({
        password : '',
        identifier : '',
        isvalid : false
    })
    const changFieldFunc = () => {
        chngField(e => !e)
        console.log(field);
    }
    const validation = (e) => {
        console.log(e.target.value);
        
        if(e.target.value.length > 3){
            chngValid({
                ...valid,
                isvalid : true
            })
        }else{
            chngValid({
                ...valid,
                isvalid : false
            })
        }
    }

    return(<>
    <div className="form_body flex flex-col xl:gap-10 md:gap-5  ">
        <div className="inputs flex flex-col gap-6 mb-auto">
            {field?(<NumberInput />) : (<Input onChange={(e)=>validation(e)}/> )}
            <Password />
        </div>
        <div className="buttons flex flex-col items-center gap-4 md:gap-2">
            <BlueButton value='Login' disable={!valid.isvalid}/>
            
            <h3 className="flex"> <hr className="bg-black border"/>or <hr /></h3>
            
            <SolidButton isMail = {field} changFieldFunc={changFieldFunc} />
            <SolidButton noCond={true} />

            <TextWithLink/>
        </div>
        <p className="text-[#7C8B9F] text-[12px] font-normal 
        w-full text-center font-manrope">© 2025 G Square Network Pvt. Ltd. All rights reserved. | T&C apply</p>
    </div>
    </>)
}
