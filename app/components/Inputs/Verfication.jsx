import { CircleCheck } from 'lucide-react'
import React from 'react'

function Verfication({isChecked=false,content}) {
  return (
    <div className="check flex gap-2 items-center">
        {isChecked?<CircleCheck  className={`w-[13.33px]`} color='#06A821'/>:
        <CircleCheck  className={`w-[13.33px]`} />}
        <div className="text-[12px] text-[#263544]">{content}</div>
    </div>
  )
}

export default Verfication