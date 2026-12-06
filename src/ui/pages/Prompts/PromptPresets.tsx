import { Text } from "@mantine/core";

import { PromptSelectCategory } from "@renderer/widgets/prompts/ui";

/**
 * Вывод настроек промптов
 */
export const PromptPresets = () => {
  return (
    <>
      <Text>Шаблоны промптов</Text>
      <PromptSelectCategory />
    </>
  );
};
