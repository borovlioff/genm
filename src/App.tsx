import { useCallback, useState } from "react";
import { useMicroserviceState } from "./hooks/useMicroserviceState";
import type { CodeBlock } from "./types/CodeBlock";
import { generateCodeBlocks } from "./utils/generateCodeBlocks";
import { CodeBlocks } from "./components/CodeBlocks";
import { ControlBar } from "./components/ControlBar";
import MainEntitySection from "./components/MainEntitySection";
import { NestedEntitiesSection } from "./components/NestedEntitiesSection";
import { downloadZip } from "./utils/downloadZip";
import { AdapterSection } from "./components/AdapterSection";


const App = () => {
  const {
    state,
    updateMainEntityName,
    addMainEntityAttribute,
    removeMainEntityAttribute,
    updateMainEntityAttribute,
    addNestedEntity,
    updateNestedEntityName,
    updateNestedEntitiesRelationType,
    removeNestedEntity,
    addNestedEntityAttribute,
    removeNestedEntityAttribute,
    updateNestedEntityAttribute,
    updateDatabaseAdapter,
    updateRestAPIAdapter,
    updateRpcAdapter,
    updateMqAdapter,
    updateLoggerAdapter,
    availableTypes,
    reset,
  } = useMicroserviceState();
  const [codeBlocks, setCodeBlocks] = useState<CodeBlock[]>([]);



  const handleGenerate = useCallback(() => {
    const blocks = generateCodeBlocks(state);
    console.log(state)
    setCodeBlocks(blocks);
  }, [state]);

  const downloadCode = useCallback(async () => {
    await downloadZip(generateCodeBlocks(state), 'microservice.zip');
  }, [state]);

  return (
    <div className="h-screen flex">
      <aside className="w-1/3 p-6 overflow-y-auto bg-white border-r">
        <ControlBar handleGenerate={handleGenerate} downloadCode={downloadCode} clearAll={reset} />
        <MainEntitySection 
          entity={state.mainEntity} 
          availableTypes={availableTypes} 
          updateMainEntityName={updateMainEntityName}
          addMainEntityAttribute={addMainEntityAttribute}
          removeMainEntityAttribute={removeMainEntityAttribute}
          updateMainEntityAttribute={updateMainEntityAttribute}
          />
        <NestedEntitiesSection
          nestedEntities={state.nestedEntities}
          avilableTypes={availableTypes}
          addNestedEntity={addNestedEntity}
          updateNestedEntityName={updateNestedEntityName}
          updateNestedEntitiesRelationType={updateNestedEntitiesRelationType}
          removeNestedEntity={removeNestedEntity}
          addNestedEntityAttribute={addNestedEntityAttribute}
          removeNestedEntityAttribute={removeNestedEntityAttribute}
          updateNestedEntityAttribute={updateNestedEntityAttribute}
        />
        <AdapterSection 
          adapters={state} 
          updateDatabaseAdapter={updateDatabaseAdapter}
          updateRestAPIAdapter={updateRestAPIAdapter}
          updateRpcAdapter={updateRpcAdapter}
          updateMqAdapter={updateMqAdapter}
          updateLoggerAdapter={updateLoggerAdapter}
        />
      </aside>
      <main className="w-2/3 p-6 overflow-y-auto bg-gray-50">
        <CodeBlocks codeBlocks={codeBlocks} />
      </main>
    </div>
  );
};


export default App;