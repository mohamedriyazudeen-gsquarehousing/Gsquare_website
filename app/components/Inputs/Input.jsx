
export const Input = ({
    type='mail',
    label='Email ID',
    placeholder='enter your email',
    sty1='',sty2='',onChange}) => {
  return (
     <div className={`${type} 
     flex flex-col gap-1.5 text-[14px] 
     text-[#3F4A55] font-medium ${sty1}
     `}>
        <label htmlFor="" className="xl:text-14px lg:text-12px md:10px">{label}</label>
        <input type={type} placeholder={placeholder} onChange={onChange}
        className={`border border-[#D4D6D9] rounded-lg 
          xl:py-3.5 xl:pl-4 lg:py-3 lg:pl-3.5 py-3 px-2.5  
          text-[#7D8992] font-normal
         ${sty2} `}/>
    </div>
  )
}
