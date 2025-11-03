import { CustomLink } from "./CustomLink"


function TextWithLink({sentence = "Don't have an account?",
    linktext ="register",link = '/ForgotPassword'}) {
  return (
        <div className="register flex gap-1">
            <span className="text-[#687078]">{sentence}</span>
            <CustomLink value={linktext} sty={'font-semibold'} 
            link={link}/>
        </div>
  )
}

export default TextWithLink