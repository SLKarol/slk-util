import { usePromptsRootStore } from "@renderer/providers/prompts";
import { observer } from "mobx-react-lite";
import { Select } from "@mantine/core";

/**
 * Выбор категории промптов
 */
export const PromptSelectCategory = observer(() => {
  const {
    categoriesStore: { arrayCategories },
    selectedCategory: { selectedEntityId, setSelectedEntityId },
  } = usePromptsRootStore();

  return (
    <Select
      label="Категории промптов"
      data={arrayCategories}
      value={selectedEntityId}
      onChange={(value) => setSelectedEntityId(value ?? "")}
    />
  );
});
PromptSelectCategory.displayName = "PromptSelectCategory";
