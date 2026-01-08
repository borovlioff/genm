import  {  type ButtonProps , Button } from "./Button";


interface ButtonAddProps extends ButtonProps{
    onClick: () => void;
}

export const ButtonAdd: React.FC<ButtonAddProps> = ({ onClick , text , flat}) => {
    return (
        <Button onClick={onClick} icon="➕" text={text} flat={flat} className=" bg-green-100 text-green-700 hover:bg-green-200" size="sm"/>
    )
}