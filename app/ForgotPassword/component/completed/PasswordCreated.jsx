import BlueButton from '@/app/components/buttons/BlueButton'
import Image from 'next/image'
import { Router, useRouter } from 'next/navigation'
import React from 'react'
// import img from '/i'
function PasswordCreated() {
  const route = useRouter()
  const bactToLogin = (e) => {
    e.preventDefault()
    route.push('/Login')
  }
  return (
    <div className='flex flex-col gap-1'> 
      <Image src={'/images/check.svg'} width={150} height={150} 
      className='mx-auto' alt='check img'/>
      <div className="text-3 text-[#6A6D71] text-center">Your password has been reset!</div>
      <div className="text-3 text-[#6A6D71] text-center mb-8">Please sign in with your new credentials</div>
      <BlueButton value={'Return to Login'} method={bactToLogin}/>
    </div>
  )
}

export default PasswordCreated