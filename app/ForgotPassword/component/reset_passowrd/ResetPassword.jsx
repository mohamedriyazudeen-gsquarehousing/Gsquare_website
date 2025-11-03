import BlueButton from '@/app/components/buttons/BlueButton'
import { Password } from '@/app/components/Inputs/Password'
import ResetPasswordInput from '@/app/components/Inputs/ResetPasswordInput'
import Verfication from '@/app/components/Inputs/Verfication'
import TextWithLink from '@/app/Login/components/sub_components/TextWithLink'
import React from 'react'

function ResetPassword({chngState}) {
    function valdation(data) {
        console.log(data.length,data.length);
        
        return data.length>0
    }
    const nextStep = () => {
        if(valdation('l')) {
            chngState('step4')
        } 
    }
  return (
    <div className="form_body flex flex-col gap-10  ">
        <div className="inputs flex flex-col gap-6">
            <ResetPasswordInput placeholder={'enter your new password'} label={'Password'} />
            <ResetPasswordInput placeholder={'re-enter your new password'} label={'Confirm Password'} />
            <div className="verfication mb-3">
                <Verfication content={'kokookokok'}/>
                <Verfication content={'kokookokok'}/>
                <Verfication content={'kokookokok'}/>
            </div>
        </div>
        <div className="buttons flex flex-col items-center gap-4">
                <BlueButton value={'Send OTP'} method={nextStep} />            
                <TextWithLink sentence='Return to' linktext='Login' link='/Login' />
        </div>
    </div>
  )
}

export default ResetPassword