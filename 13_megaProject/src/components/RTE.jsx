import { Controller } from "react-hook-form"
import TinyEditor from "./TinyEditor"

function RTE({ name, label, control,defaultValue }) {
    return (
        <>
            {label && (
                <label>{label}</label>
            )}
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render={({ field: { onChange, value } }) => (
                    <TinyEditor onChange={onChange} value={value} />
                )}
                // render={({ field }) => (
                //     <TinyEditor onChange={field.onChange} value={field.value} />
                // )}
            />
        </>
    )
}

export default RTE