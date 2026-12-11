import {
  SelectHoliday,
  ShouldWriteAboutHolidayWithAICheckbox,
} from "@renderer/widgets/holidays/ui";
import {
  RedditCountSelected,
  RedditListPostMedia,
  RedditPromptPreset,
  RedditToolbarSelected,
} from "@renderer/widgets/reddit/ui/post";
import { ListMedia } from "@renderer/widgets/shared/ui";

import commonStyles from "@renderer-shared/ui/containers.module.css";

/**
 * Списки выбранного для отправки
 */
export const RedditPost = () => {
  return (
    <div className={commonStyles.containerTabContent}>
      <RedditCountSelected />
      <SelectHoliday />
      <ShouldWriteAboutHolidayWithAICheckbox />
      <div>
        <RedditPromptPreset />
      </div>
      <RedditToolbarSelected />
      <div className={commonStyles.containerOverFlow}>
        <ListMedia>
          <RedditListPostMedia />
        </ListMedia>
      </div>
    </div>
  );
};
