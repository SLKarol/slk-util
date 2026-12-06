import { createContext } from "react";

import { type PromptsRootStore } from "@renderer-features/prompts/model";

/**
 * Контекст mobx стора "Промпты"
 */
export const PromptsContext = createContext<PromptsRootStore>(
  {} as PromptsRootStore,
);
