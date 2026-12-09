
import { forwardRef } from "react";

const CustomInput = forwardRef(function CustomInput({ label, ...props }, ref) {
    return (
        <div className="field">
            <label>{label}</label>
            <input ref={ref} {...props} />
        </div>
    );
});

export default CustomInput;
