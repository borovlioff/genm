import { CheckboxTextList } from "../shared/ui/Checkbox/CheckboxTextList";
import type { MicroserviceState } from "../hooks/useMicroserviceState";

type UpdateAdapter = (key:any, value: boolean) => void;

export interface AdapterSectionProps {
    adapters: MicroserviceState;
    updateDatabaseAdapter: UpdateAdapter;
    updateRestAPIAdapter: UpdateAdapter;
    updateRpcAdapter: UpdateAdapter;
    updateMqAdapter: UpdateAdapter;
    updateLoggerAdapter: UpdateAdapter;
}

export const AdapterSection: React.FC<AdapterSectionProps> = (props) => {
    const { adapters, updateDatabaseAdapter, updateRestAPIAdapter, updateRpcAdapter, updateMqAdapter, updateLoggerAdapter } = props;

    return (
        <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Adapters</h2>
            <div className="flex flex-wrap">
                <div className="flex flex-col gap-2">
                    <CheckboxTextList
                        title="Database"
                        items={adapters.databaseAdapters}
                        onChange={(key, checked) => updateDatabaseAdapter(key, checked)}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <CheckboxTextList
                        items={adapters.restAPIAdapters}
                        title="Rest API"
                        onChange={(key, checked) => updateRestAPIAdapter(key, checked)}
                    />
                    <CheckboxTextList
                        items={adapters.rpcAdapters}
                        title="RPC"
                        onChange={(key, checked) => updateRpcAdapter(key, checked)}
                    />
                    <CheckboxTextList
                        items={adapters.mqAdapters}
                        title="MQ"
                        onChange={(key, checked) => updateMqAdapter(key, checked)}
                    />
                    <CheckboxTextList
                        items={adapters.loggerAdapters}
                        title="Logger"
                        onChange={(key, checked) => updateLoggerAdapter(key, checked)}
                    />
                </div>
            </div>
        </section>
    );
};

export default AdapterSection;