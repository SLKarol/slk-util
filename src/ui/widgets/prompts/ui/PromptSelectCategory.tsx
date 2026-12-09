import { observer } from "mobx-react-lite";

import { usePromptsRootStore } from "@renderer/providers/prompts";
import { Select } from "@mantine/core";

/**
 * Выбор категории промптов
 */
export const PromptSelectCategory = observer(() => {
  const {
    categoriesStore: { arrayCategories },
    selectedCategory: { selectedEntityId },
    onChangePromptCategory,
  } = usePromptsRootStore();

  return (
    <Select
      label="Категории промптов"
      data={arrayCategories}
      value={selectedEntityId}
      onChange={(value) => onChangePromptCategory(value ?? "")}
    />
  );
});
PromptSelectCategory.displayName = "PromptSelectCategory";
