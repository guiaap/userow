import { useState } from "react";
import Icon from "./Icon.jsx";

function FormField({ 
    id, 
    label, 
    inputType,
    placeholder, 
    errorMessage,
    value,
    setFunction, 
}) {

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    let type = inputType;

    if(inputType === "password") {
        if(isPasswordVisible) type = "text";
        else type = "password";  
    }

    return (
        <fieldset className="
            flex flex-col gap-1
        ">
            <label 
                htmlFor={id}
                className="
                    text-[0.9rem]
                    text-(--color-text-secondary)
                "
            >
                {label}
            </label>

            <div className="relative">
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(event) => setFunction(event.target.value)}
                    className="
                        w-full
                        px-2 py-1
                        text-[0.9rem]
                        bg-(--color-surface)
                        border border-(--color-border)
                        rounded-md
                        outline-none
                        transition-colors duration-300
                        focus:border-(--color-focus)
                        placeholder:text-(--color-text-muted)
                    "
                />
                { inputType === "password" && (
                    <button 
                        type="button"
                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        className="
                            absolute 
                            right-3 top-1/2 
                            -translate-y-1/2
                            cursor-pointer
                            outline-none
                         "
                    >
                        <Icon 
                            name={ isPasswordVisible ? "visibilityOff" : "visibility" } 
                            size={20} 
                            color="var(--color-text-secondary)"
                        /> 
                    </button>
                )}
            </div>
            <p className="text-[0.7rem] text-(--color-danger) leading-none">
                {errorMessage}
            </p>
        </fieldset>
    );
}

export default FormField;
