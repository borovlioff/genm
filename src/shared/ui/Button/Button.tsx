import clsx from "clsx";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: React.ReactNode | string;
    flat?: boolean;
    text?:string
    size?: "sm" | "md" | "lg";
}

const FlatButtonStyles = clsx(
    "px-2 aspect-square text-sm rounded-full transition"
)

const ButtonStyles = clsx(
    "px-3 py-1 text-sm rounded transition"
)

const SizesStyles = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-md",
    lg: "px-4 py-2 text-lg",
}


export const Button: React.FC<ButtonProps> = ({icon,text, flat, onClick , className , size="md"}) => {

    if(flat){
        return <button type="button" onClick={onClick} className={clsx(FlatButtonStyles, className, SizesStyles[size])}>
            {icon && <span>{icon}</span>}
            {text && <span className="ml-2">{text}</span>}
        </button>
    }
    return (
        <button type="button" onClick={onClick} className={clsx(ButtonStyles, className,SizesStyles[size])}>
            {icon && <span>{icon}</span>}
            {text && <span className="ml-2">{text}</span>}
        </button>
    )
}

export default Button;