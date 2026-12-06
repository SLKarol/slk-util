import { Title } from "@mantine/core";
import { useParams } from "react-router-dom";
import { match } from "ts-pattern";

import {
  PROMPT_CATEGORIES,
  PROMPT_PRESETS,
} from "@renderer/widgets/prompts/lib/constants";

/**
 * Выбранная настройка промптов - Заголовок
 */
export const PromptsSelectedHeader = () => {
  const { setting = "" } = useParams();

  return match(setting)
    .with(PROMPT_CATEGORIES, () => <Title order={3}>Типы промптов</Title>)
    .with(PROMPT_PRESETS, () => <Title order={3}>Шаблоны промптов</Title>)
    .otherwise(() => null);
};
