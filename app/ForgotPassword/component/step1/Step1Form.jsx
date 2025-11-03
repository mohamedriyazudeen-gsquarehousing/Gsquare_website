import BlueButton from '@/app/components/buttons/BlueButton'
import { Input } from '@/app/components/Inputs/Input'
import TextWithLink from '@/app/Login/components/sub_components/TextWithLink'
import React from 'react'

function Step1Form({chngState}) {
    function valdation(data) {
        console.log(data.length,data.length);
        
        return data.length>0
    }
    const nextStep = () => {
        if(valdation('l')) {
            chngState('step2')
        } 
    }
  return (
    <div className="form_body flex flex-col gap-10  ">
        <div className="inputs flex flex-col gap-6">
            <Input onChange={nextStep} />
            
            
        </div>

        <div className="buttons flex flex-col items-center gap-4">
            <BlueButton value={'Send OTP'} method={nextStep} />            
            <TextWithLink sentence='Return to' linktext='Login' link='/Login' />
        </div>
    </div>
  )
}

export default Step1Form