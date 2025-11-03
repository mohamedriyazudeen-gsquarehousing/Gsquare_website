import React from 'react'
import { Button } from './Button'

function BlueButton({value,disable = false,method}) {
  if(disable)  return(
  <Button 
  style="bg-[#CBD5E1] text-white border-[#CBD7EC]"
  value={value} />
)
  return (
    <Button style="bg-linear-to-t from-[#196BFB] to-[#6F9FFB] text-white"
            value={value} method={method}/>

  )
}

export default BlueButton