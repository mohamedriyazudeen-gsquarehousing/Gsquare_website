import Image from "next/image"

function SideImage() {
  return (
     <div className="relative  bg-[#3079FB] 
     w-1/2  md:grid hidden">
                    <div className="logo w-20 h-3 z-10 ml-4 mt-4 ">
                        <Image
                        src="/images/Logo.png"
                        alt="Login background"
                        width={150}
                        height={60}
                        className="object-cover object-center"
                    />
                    </div>
                    <Image
                        src="/images/image 66.png"
                        alt="Login background"
                        fill
                        className="object-cover object-center"
                    />
                    <div className="dhoni z-10 mt-auto w-full h-[350px]">
                        <Image
                        src="/images/Dhoni.png"
                        alt="Login background"
                        fill
                        className=" object-cover object-center h-full%"
                    />
                    </div>
            </div>
  )
}

export default SideImage