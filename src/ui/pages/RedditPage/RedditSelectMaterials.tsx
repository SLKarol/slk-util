import {
  RedditGetNewRecords,
  RedditListMedia,
  RedditMoreNews,
  RedditMySubscribes,
  RedditSearchChannels,
} from "@renderer/widgets/reddit/ui";
import { ListMedia } from "@renderer/widgets/shared/ui";

import styles from "./RedditSelectMaterials.module.css";
import commonStyles from "@renderer-shared/ui/containers.module.css";

/**
 * Раздел выбора материалов.
 */
export const RedditSelectMaterials = () => {
  return (
    <div className={commonStyles.containerTabContent}>
      <div className={styles.toolbar}>
        <RedditSearchChannels />
        <RedditMySubscribes className={styles.row2} />
        <RedditGetNewRecords />
      </div>
      <div className={commonStyles.containerOverFlow}>
        <ListMedia>
          <RedditListMedia />
        </ListMedia>
      </div>
      <RedditMoreNews />
    </div>
  );
};
RedditSelectMaterials.displayName = "RedditSelectMaterials";
