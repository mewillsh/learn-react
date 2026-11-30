import { useId } from "react"

export default function Input({label, className = "",type="text",ref,...props}){
    const id = useId()
    return(<>
    {label && <label htmlFor={id}>{label}</label>}
    <input type={type} className={`${className}`} {...props} ref={ref} id={id}/>
    </>)
}