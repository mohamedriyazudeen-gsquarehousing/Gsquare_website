'use client'
import { useEffect, useState } from 'react'
import Otp from './Otp'
import TextWithLink from '@/app/Login/components/sub_components/TextWithLink'
import BlueButton from '@/app/components/buttons/BlueButton'
import { SquarePen } from 'lucide-react'

function OtpForm({chngState}) {
    const start = 59
     const [timeLeft, setTimeLeft] = useState(start);
     function valdation(data) {
        console.log(data.length,data.length);
        
        return data.length>0
    }
    const nextStep = () => {
        if(valdation('l')) {
            chngState('step3')
        } 
    }

  useEffect(() => {
    if (timeLeft <= 0) {
        setTimeLeft(0)
        return
    };

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    // cleanup on unmount or stop
    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <>
    <TextWithLink sentence='dkjslkndlksndlksa' linktext={<SquarePen className='w-5'/>} />
    <Otp/>
    <div className="flex gap-2">
        <TextWithLink sentence='Didnt get the code?' linktext='Resend OTP' />
        <h3 >{timeLeft}</h3>
    </div>
    <div className="buttons flex flex-col items-center gap-4">
            <BlueButton value={'verify'} method={nextStep} />            
            <TextWithLink sentence='Return to' linktext='Login' link='/Login' />
    </div>
    </>
  )
}

export default OtpForm