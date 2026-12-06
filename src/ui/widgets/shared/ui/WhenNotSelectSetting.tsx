import { PropsWithChildren } from "react";
import { Text } from "@mantine/core";
import { useParams } from "react-router-dom";

/**
 * Компонент для отображения содержимого, когда не выбрана настройка
 */
export const WhenNotSelectSetting = ({ children }: PropsWithChildren) => {
  const { setting = "" } = useParams();

  if (setting) return null;

  return <Text>{children}</Text>;
};
