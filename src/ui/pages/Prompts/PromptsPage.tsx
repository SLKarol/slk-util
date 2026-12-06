import { AppShell } from "@mantine/core";
import { Outlet } from "react-router-dom";

import {
  StackWithMenu,
  WhenNotSelectSetting,
} from "@renderer/widgets/shared/ui";
import { PROMPT_MENU } from "@renderer/widgets/prompts/lib/constants";
import { useInitHandlers } from "./helpers";

import { PromptsSelectedHeader } from "@renderer/widgets/prompts/ui";

import styles from "./PromptsPage.module.css";

/**
 * Страница настроек промптов
 */
export const PromptsPage = () => {
  useInitHandlers();

  return (
    <AppShell navbar={{ width: 300, breakpoint: "sm" }} h="100vh">
      <AppShell.Navbar p="xs">
        <StackWithMenu menuItems={PROMPT_MENU} />
      </AppShell.Navbar>
      <AppShell.Main className={styles.main}>
        <div className={styles.content}>
          <WhenNotSelectSetting>Настройка промптов.</WhenNotSelectSetting>
          <PromptsSelectedHeader />
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
};
