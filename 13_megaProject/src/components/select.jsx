import { useId } from "react"

function Select({option,className = '',label,ref,...props}){
    let id = useId()
    return(
        <>
        {label && <label htmlFor={id}>{label}</label>}
        <select name={label} id={id} ref={ref}>
        {
            option?.map((item)=>(
                <option value={item} key={option}>{option}</option>
            ))
        }
        </select>
        </>
    )
}

export default Select;