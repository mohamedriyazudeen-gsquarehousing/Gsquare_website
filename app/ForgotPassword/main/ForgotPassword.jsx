import React from 'react'
import Container from './Container'

function ForgotPassword() {
  return (
    <div className="relative inset-0 h-full w-full 
    flex items-center justify-center">
      {/* Overlay layer */}
      <div className="absolute w-full h-full inset-0 backdrop-blur-[2px]
        bg-[#66666E]/20">
        </div>
        <Container />
    </div>
  )
}

export default ForgotPassword
// bg-[#01090E]/80