import {
  SelectHoliday,
  ShouldWriteAboutHolidayWithAICheckbox,
} from "@renderer/widgets/holidays/ui";
import { ListMedia } from "@renderer/widgets/shared/ui";
import {
  YaCountSelected,
  YaListPostMedia,
  YaSelectPromptPreset,
  YaToolbarSelected,
} from "@renderer/widgets/yaplakal/ui/post-material";

import commonStyles from "@renderer-shared/ui/containers.module.css";

/**
 * Списки выбранного для отправки
 */
export const YaPost = () => {
  return (
    <div className={commonStyles.containerTabContent}>
      <YaCountSelected />
      <SelectHoliday />
      <ShouldWriteAboutHolidayWithAICheckbox />
      <YaSelectPromptPreset />
      <YaToolbarSelected />
      <div className={commonStyles.containerOverFlow}>
        <ListMedia>
          <YaListPostMedia />
        </ListMedia>
      </div>
    </div>
  );
};
