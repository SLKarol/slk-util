import { observer } from "mobx-react-lite";
import { Outlet } from "react-router-dom";

import { RedditPageTabs } from "@renderer/widgets/reddit/ui";

import { useInitHandlers } from "./helpers";

import styles from "@renderer-shared/ui/containers.module.css";

/**
 * Страница работы с Reddit
 */
export const RedditPage = observer(() => {
  useInitHandlers();
  return (
    <div className={styles.pageWithToolbar}>
      <RedditPageTabs />
      <Outlet />
    </div>
  );
});
RedditPage.displayName = "RedditPage";
