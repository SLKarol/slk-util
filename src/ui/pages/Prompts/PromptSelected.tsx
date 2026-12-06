import { useParams } from "react-router-dom";
import { match } from "ts-pattern";

import {
  PROMPT_CATEGORIES,
  PROMPT_PRESETS,
} from "@renderer/widgets/prompts/lib/constants";
import { PromptCategories } from "./PromptCategories";
import { PromptPresets } from "./PromptPresets";

/**
 * Настройка / Выбранный раздел
 */
export const PromptSelected = () => {
  const { setting = "" } = useParams();

  return match(setting)
    .with(PROMPT_CATEGORIES, () => <PromptCategories />)
    .with(PROMPT_PRESETS, () => <PromptPresets />)
    .otherwise(() => <div>Unknown setting: {setting}</div>);
};
