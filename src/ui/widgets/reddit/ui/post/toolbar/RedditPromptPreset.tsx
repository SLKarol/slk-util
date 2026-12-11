import { observer } from "mobx-react-lite";
import { Select } from "@mantine/core";

import { useRedditRootStore } from "@renderer/providers/reddit";
import { useRootStore } from "@renderer/providers/useRootStore";

/**
 * Выбрать пресет промптов для составления поздравления
 */
export const RedditPromptPreset = observer(() => {
  const {
    promptPresets: { promptTemplates },
    selectedPropmtPreset: { selectedEntityId, setSelectedEntityId },
  } = useRedditRootStore();
  const {
    holidaysStore: { shouldWriteAboutHolidayWithAI },
  } = useRootStore();

  return (
    <Select
      label="Выберете промпт для составления поздравления"
      data={promptTemplates.map((d) => ({ label: d.name, value: `${d.id}` }))}
      disabled={!shouldWriteAboutHolidayWithAI}
      value={selectedEntityId}
      onChange={(selectedPrompt) => setSelectedEntityId(selectedPrompt ?? "")}
      w="50%"
      mb="0.5rem"
    />
  );
});
RedditPromptPreset.displayName = "RedditPromptPreset";
