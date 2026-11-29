import { Text, TextProps } from "@mantine/core";

interface Props extends TextProps {
  /**
   * Количество выбранного
   */
  count: number;
}

/**
 * Компонент вывода количества выбранного
 */
export const CountSelect = ({ count, ...props }: Props) => {
  return <Text {...props}>{`Выбрано: ${count}`}</Text>;
};
