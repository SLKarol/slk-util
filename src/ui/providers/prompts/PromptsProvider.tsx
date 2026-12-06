import { type FC, type PropsWithChildren, useMemo } from "react";

import { PromptsRootStore } from "@renderer-features/prompts/model";

import { PromptsContext } from "./PromptsContext";

/**
 * Провайдер mobx стора промптов
 */
export const PromptsProvider: FC<PropsWithChildren<unknown>> = ({
  children,
}) => {
  const valueContext = useMemo(() => {
    /**
     * mobx стор "Промпты"
     */
    const promptsRootStore = new PromptsRootStore();
    return promptsRootStore;
  }, []);

  return (
    <PromptsContext.Provider value={valueContext}>
      {children}
    </PromptsContext.Provider>
  );
};
