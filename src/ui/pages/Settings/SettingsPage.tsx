import { AppShell } from "@mantine/core";
import { Outlet } from "react-router-dom";

import {
  StackWithMenu,
  WhenNotSelectSetting,
} from "@renderer/widgets/shared/ui";
import { SETTINGS_MENU } from "@renderer/widgets/settings/lib/constants";

import styles from "./SettingsPage.module.css";

/**
 * Настройка
 */
export const SettingsPage = () => {
  return (
    <AppShell navbar={{ width: 300, breakpoint: "sm" }} h="100vh">
      <AppShell.Navbar p="xs">
        <StackWithMenu menuItems={SETTINGS_MENU} />
      </AppShell.Navbar>
      <AppShell.Main className={styles.main}>
        <div className={styles.content}>
          <WhenNotSelectSetting>Настройка приложения.</WhenNotSelectSetting>
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
};
