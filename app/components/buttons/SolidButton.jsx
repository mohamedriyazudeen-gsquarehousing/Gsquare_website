import { Mail, Phone } from "lucide-react"
import { Button } from "./Button"
import Image from "next/image"

export const SolidButton = ({isMail = false,changFieldFunc,noCond=false}) => {
  if(noCond) return(
    <Button style="bg-white border border-[#C8CACA] text-[#303946] 
            font-medium text-3.5 flex justify-center items-center gap-2"
            value={'Continue with Google'}
            logo={<Image width={20} height={20} 
            src={'/images/Google.png'} />}/>
  )
  return (
     <Button style="bg-white border border-[#C8CACA] text-[#303946]
            font-medium text-3.5 flex justify-center items-center gap-2"

            value={`Continue with ${isMail? 'Email ID' : 'Phone Number'}` }  
            logo={isMail?<Mail className="w-5 h-5"/> : <Phone className="w-5 h-5"/> }
            method={changFieldFunc}/>
  )
}