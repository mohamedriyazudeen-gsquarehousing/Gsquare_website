import FormContainer from "./FormContainer"

export const  Login = ({ isvisible }) => {
  if (!isvisible) return null

  return (
    <div className="relative  h-full w-full 
    flex items-center justify-center overflow-y-scroll">
      {/* Overlay layer */}
      <div className="absolute w-full h-full inset-0 backdrop-blur-[2px]
        bg-[#66666E]/30"></div>

      {/* Form container */}
      <FormContainer/>
    </div>
  )
}
// bg-[#01090E]/80

   