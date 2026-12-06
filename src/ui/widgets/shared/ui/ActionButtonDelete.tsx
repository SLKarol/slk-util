import { ActionIcon, Button, Group, Modal, Text, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconTrash } from "@tabler/icons-react";

export interface ActionButtonDeleteProps {
  /** Коллбэк, вызываемый при подтверждении удаления */
  onConfirm: () => void | Promise<void>;
  /** Текст тултипа и aria-label для кнопки */
  tooltip?: string;
  /** Заголовок модального окна */
  title?: string;
  /** Текст-описание внутри модального окна */
  message?: string;
  /** Состояние загрузки / блокировки кнопки */
  busy?: boolean;
}

export const ActionButtonDelete = ({
  onConfirm,
  tooltip = "Удалить",
  title = "Подтверждение удаления",
  message = "Вы уверены, что хотите удалить этот элемент? Это действие нельзя отменить.",
  busy = false,
}: ActionButtonDeleteProps) => {
  const [opened, { open, close }] = useDisclosure(false);

  const handleConfirm = async () => {
    await onConfirm();
    close();
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        title={title}
        centered
        closeOnClickOutside={!busy}
        closeOnEscape={!busy}
        withCloseButton={!busy}
      >
        <Text size="sm" mb="lg">
          {message}
        </Text>

        <Group justify="flex-end" gap="sm">
          <Button variant="default" onClick={close} disabled={busy}>
            Отмена
          </Button>
          <Button color="red" onClick={handleConfirm} loading={busy}>
            Удалить
          </Button>
        </Group>
      </Modal>

      <Tooltip label={tooltip} disabled={busy}>
        <ActionIcon
          type="button"
          variant="light"
          color="red"
          size="lg"
          aria-label={tooltip}
          disabled={busy}
          onClick={open}
        >
          <IconTrash size={18} stroke={1.5} />
        </ActionIcon>
      </Tooltip>
    </>
  );
};
