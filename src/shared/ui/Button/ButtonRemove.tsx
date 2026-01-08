import  {  type ButtonProps , Button } from "./Button";


interface ButtonRemoveProps extends ButtonProps{
    onClick: () => void;
}

export const ButtonRemove: React.FC<ButtonRemoveProps> = ({ onClick }) => {
    return (
        <Button onClick={onClick} icon="❌" flat className="bg-red-100 text-red-700 hover:bg-red-200" size="sm"/>
    )
}
export default ButtonRemove;
