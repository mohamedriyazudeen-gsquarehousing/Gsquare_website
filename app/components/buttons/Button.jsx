export const Button = ({style,value,method,logo}) => {
  return (
    <button className={` 
            rounded-lg py-3.5 px-3 w-full cursor-pointer ${style}`}
            onClick={method} >{logo?logo:''} {value}</button>
  )
}
