import { Outlet } from "react-router-dom";

import { YaPageTabs } from "@renderer/widgets/yaplakal/ui/tab-page/YaPageTabs";

import { useInitHandlers } from "./helpers/useInitHandlers";

import styles from "@renderer-shared/ui/containers.module.css";

/**
 * Странциа работы с Я.Плакал
 */
export const YaPage = () => {
  useInitHandlers();
  return (
    <div className={styles.pageWithToolbar}>
      <YaPageTabs />
      <Outlet />
    </div>
  );
};
