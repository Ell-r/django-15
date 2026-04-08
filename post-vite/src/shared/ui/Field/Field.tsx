import type {IField} from "../../../types/field/IField.ts";
import {memo} from "react"

interface FieldProps {
    field: IField;
}

const Field = ({field}: FieldProps) =>{
    return(
        <div className={field.fieldStyle}>
            {field.label && <label htmlFor={field.id} className="control-label">{field.label}</label>}

            <input
                name = {field.name}
                className={`
                      w-full px-4 py-2 rounded-xl border
                      transition-all duration-200
            
                      ${field.error
                            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                            : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
                        }
            
                      focus:outline-none focus:ring-2
            
                      ${field.disabled ? "bg-slate-100 cursor-not-allowed opacity-70" : "bg-white"}
            
                      ${field.className ?? ""}
                    `}
                   id={field.id}
                   type={field.type}
                   value={field.value}
                   onChange={field.onChange}
                   placeholder={field.placeholder}
                   disabled={field.disabled}
                   />
        </div>
    )
}

export default memo(Field);