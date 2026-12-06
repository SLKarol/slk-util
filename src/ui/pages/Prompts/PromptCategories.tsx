import { observer } from "mobx-react-lite";
import { Text, Toolbar } from "@mantine/core";

import styles from "./PromptCategories.module.css";
import { PromptsAddCategory } from "@renderer/widgets/prompts/ui";
import { usePromptsRootStore } from "@renderer/providers/prompts";
import { PromptCategoryCard } from "@renderer/widgets/prompts/ui/PromptCategoryCard";

/**
 * Компонент для отображения списка категорий промптов
 */
export const PromptCategories = observer(() => {
  const {
    categoriesStore: { categories },
  } = usePromptsRootStore();

  return (
    <>
      <Text>
        Задаются типы промптов, которые будут использованы в различных частях
        приложения.
      </Text>
      <Text fw={700}>Важно!</Text>
      <Text>
        Все названия участвуют в логике выбора промпта. Удалить их или менять их{" "}
        <strong>название</strong> крайне нежелательно.
      </Text>

      <Toolbar withBorder={false} className={styles.toolbar}>
        <PromptsAddCategory />
      </Toolbar>
      <div className={styles.component}>
        {categories.map((category) => (
          <PromptCategoryCard key={category.id} category={category} />
        ))}
      </div>
    </>
  );
});
PromptCategories.displayName = "PromptCategories";
