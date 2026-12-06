import { useContext } from "react";

import { PromptsContext } from "./PromptsContext";

/**
 * Хук для обращения к стору "Промпты"
 */
export const usePromptsRootStore = () => useContext(PromptsContext);
