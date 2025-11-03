"use client"
import React, { useRef, useState } from "react";

export default function OtpInput({ }) {
  const [otp, setOtp] = useState(Array(6).fill("")); // Array with 6 empty strings
  const inputRefs = useRef([]); // Array of refs for each input field
  const [error, setError] = useState(""); 

  const handleKeyDown = (e) => {
    if (
      !/^[0-9]{1}$/.test(e.key) &&
      e.key !== "Backspace" &&
      e.key !== "Delete" &&
      e.key !== "Tab" &&
      !e.metaKey
    ) {
      e.preventDefault();
    }

    if (e.key === "Delete" || e.key === "Backspace") {
      const index = inputRefs.current.indexOf(e.target);
       setOtp((prevOtp) => {
      const newOtp = [...prevOtp];
      newOtp[index] = ""; // clear current

      // if already empty, move left
      if (index > 0 ) {
        inputRefs.current[index - 1].focus();
      }

      return newOtp;
    });
      // if (index > 0) {
      //   setOtp((prevOtp) => [
      //     ...prevOtp.slice(0, index - 1),
      //     "",
      //     ...prevOtp.slice(index),
      //   ]);
      //   inputRefs.current[index - 1].focus();
      // }
    }
  };

  const handleInput = (e) => {

    const { target } = e;
    const index = inputRefs.current.indexOf(target);
    if (target.value) {
      setOtp((prevOtp) => [
        ...prevOtp.slice(0, index),
        target.value,
        ...prevOtp.slice(index + 1),
      ]);
      if (index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };  

  const handleFocus = (e) => {
    e.target.select();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");
    if (!new RegExp(`^[0-9]{${otp.length}}$`).test(text)) {
      return;
    }
    const digits = text.split("");
    setOtp(digits);
  };

  return (
    <section className="bg-white  dark:bg-dark">
      <div className="container">
        <form id="otp-form" className="flex gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={digit}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onPaste={handlePaste}
              ref={(el) => (inputRefs.current[index] = el)}
              className="shadow-xs flex items-center justify-center 
              w-13 h-13 aspect-square xl:w-14 p-3
              rounded-lg border border-stroke border-[#044AC6] text-[#2C3135] 
               bg-[#397FFB]  text-center text-2xl font-medium text-gray-5 outline-none sm:text-4xl dark:border-dark-3 dark:bg-white/5"
            />
          ))}
          {/* You can conditionally render a submit button here based on otp length */}
        </form>
        {otp.join('').toString() == '000000'?
        <p className="text-[#911212] mt-2.5">OTP is incorrect. Please try again.</p>:''}
        
      </div>
    </section>
  );
}
