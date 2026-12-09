import { observer } from "mobx-react-lite";
import { Text, Toolbar } from "@mantine/core";

import {
  PromptPresetCard,
  PromptsAddPreset,
  PromptSelectCategory,
  PromptSelectCategoryDescription,
} from "@renderer/widgets/prompts/ui";

import { usePromptsRootStore } from "@renderer/providers/prompts";

import styles from "./PromptPresets.module.css";

/**
 * Вывод настроек промптов
 */
export const PromptPresets = observer(() => {
  const {
    promptPresets: { promptTemplates },
  } = usePromptsRootStore();

  return (
    <>
      <Text>Шаблоны промптов</Text>
      <div className={styles.containerWidth}>
        <PromptSelectCategory />
      </div>
      <PromptSelectCategoryDescription />
      <Toolbar withBorder={false} className={styles.toolbar}>
        <PromptsAddPreset />
      </Toolbar>
      <div className={styles.containerScroll}>
        {promptTemplates.map((preset) => (
          <PromptPresetCard key={preset.id} preset={preset} />
        ))}
      </div>
    </>
  );
});
PromptPresets.displayName = "PromptPresets";
