import type { ButtonProps } from "../assets/types";

export const Button = ({ title, onClick, disabled }: ButtonProps) => {
    return (
        <button onClick={onClick} disabled={disabled}>
            {title}
        </button>
    );
};
