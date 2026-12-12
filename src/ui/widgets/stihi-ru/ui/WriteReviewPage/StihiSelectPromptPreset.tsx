import { observer } from "mobx-react-lite";
import { Select } from "@mantine/core";

import { useStihiRuRootStore } from "@renderer/providers/stihi-ru/useStihiRuRootStore";

/**
 * Выбрать промпт для генерации реакции
 */
export const StihiSelectPromptPreset = observer(() => {
  const {
    promptPresets: { promptTemplates },
    selectedPropmtPreset: { selectedEntityId, setSelectedEntityId },
  } = useStihiRuRootStore();

  return (
    <Select
      label="Выберете промпт для составления поздравления"
      data={promptTemplates.map((d) => ({ label: d.name, value: `${d.id}` }))}
      value={selectedEntityId}
      onChange={(selectedPrompt) => setSelectedEntityId(selectedPrompt ?? "")}
      mb="0.5rem"
    />
  );
});
StihiSelectPromptPreset.displayName = "StihiSelectPromptPreset";
