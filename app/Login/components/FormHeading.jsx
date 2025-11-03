
export const FormHeading = ({
    heading="Welcome to GSquare",
    para='Enter yout credential for smooth login',
    stylhead=''}) => {
    return(<>
    <div className={`form_head mb-10  `}>
     <h1 className="xl:text-[32px] lg:text-[26px] text-[20px] font-main text-mainColor font-extrabold">{heading} </h1>
     <p className="xl:text-[14px] md:text-[12px] font-medium text-[#626B76] font-main  ">
        {para}</p>
    </div>
    </>)
}