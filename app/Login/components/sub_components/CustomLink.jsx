import Link from "next/link"

export const CustomLink = ({value,link,sty}) => {
  return (
    <Link className={`text-[#3174EC] font-manrope ${sty}`} href={link?link:'/'}>{value}</Link>
  )
}
