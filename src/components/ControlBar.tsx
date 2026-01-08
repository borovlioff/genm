import Button from "../shared/ui/Button/Button";

interface ControlBarProps {
    handleGenerate: () => void;
    downloadCode: () => void;
    clearAll: () => void;
}

export const ControlBar: React.FC<ControlBarProps> = ({handleGenerate, downloadCode, clearAll}) => {

    return (
         <header className="mb-6 flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-blue-600">MicroGen</h1>
                  <div>
                    <Button onClick={clearAll} icon="❌" text="Clear" className="bg-red-100 text-red-700 hover:bg-red-200" size="sm"/>
                    <Button onClick={downloadCode} icon="📦" text="Export" className="bg-green-100 text-green-700 hover:bg-green-200" size="sm"/>
                    <Button onClick={handleGenerate} icon="▶️" text="Generate" className="bg-blue-600 text-white hover:bg-blue-700" size="sm"/>
                  </div>
                </header>
            )}