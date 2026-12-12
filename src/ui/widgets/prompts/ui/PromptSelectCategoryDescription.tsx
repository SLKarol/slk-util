import { observer } from "mobx-react-lite";
import { Card } from "@mantine/core";

import { usePromptsRootStore } from "@renderer/providers/prompts";

import styles from "./PromptSelectCategoryDescription.module.css";

/**
 * Вывести описание выбранной категории промпта
 */
export const PromptSelectCategoryDescription = observer(() => {
  const { selectedPromptDescription } = usePromptsRootStore();

  if (selectedPromptDescription)
    return (
      <Card
        shadow="sm"
        padding="xs"
        radius="md"
        withBorder
        className={styles.component}
      >
        {selectedPromptDescription}
      </Card>
    );

  return null;
});
PromptSelectCategoryDescription.displayName = "PromptSelectCategoryDescription";
