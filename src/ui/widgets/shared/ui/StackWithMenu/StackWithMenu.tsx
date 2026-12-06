import { Stack } from "@mantine/core";
import { Link, useParams } from "react-router-dom";

import styles from "./StackWithMenu.module.css";

interface StackWithMenuProps {
  menuItems: { label: string; link: string }[];
}

/**
 * Компонент, который отображает стек и меню  внутри него
 */
export const StackWithMenu = ({ menuItems }: StackWithMenuProps) => {
  const { setting = "" } = useParams();
  return (
    <Stack gap="xs">
      {menuItems.map(({ label, link }) => (
        <Link
          key={link}
          className={styles.link}
          data-active={link === setting ? true : undefined}
          to={link}
        >
          {label}
        </Link>
      ))}
    </Stack>
  );
};
