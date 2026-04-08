import {memo} from "react";
import type {IButton} from "../../../types/button/IButton.ts";

interface ButtonProps {
    button: IButton;
}

const Button = ({button}: ButtonProps) =>{
    return(
        <button
            className={button.className}
            type ={button.type || "button"}
            disabled={button.isDisabled}
            onClick={button.onClick}>
            {button.children}
        </button>
    )
}

export default memo(Button);