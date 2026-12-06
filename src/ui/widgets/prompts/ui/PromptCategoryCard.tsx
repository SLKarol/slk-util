import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import {
  Card,
  Stack,
  Text,
  TextInput,
  Textarea,
  Group,
  Button,
  Tooltip,
  ActionIcon,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { IconCheck, IconArrowBackUp, IconTrash } from "@tabler/icons-react";

import { type PromptCategoryStore } from "@renderer-features/model/prompt-category";
import { usePromptsRootStore } from "@renderer/providers/prompts";

type Props = {
  /**
   * Категория промптов
   */
  category: PromptCategoryStore;
};

/**
 * Карточка категории промптов
 */
export const PromptCategoryCard = observer(({ category }: Props) => {
  const {
    categoriesStore: { busy, remove },
  } = usePromptsRootStore();

  // Читаем observable-поля на верхнем уровне рендера (внутри реактивного контекста observer)
  const currentName = category.name;
  const currentDescription = category.description ?? "";

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: currentName,
      description: currentDescription,
    },
    validate: {
      name: (value) =>
        value.trim().length === 0 ? "Название не может быть пустым" : null,
    },
  });

  // Синхронизируем форму, используя уже обычные строки (без обращения к стору внутри useEffect)
  useEffect(() => {
    const values = {
      name: currentName,
      description: currentDescription,
    };
    form.setInitialValues(values);
    form.setValues(values);
  }, [currentName, currentDescription]);

  const handleSave = (values: typeof form.values) => {
    const updatedData = {
      name: values.name.trim(),
      description: values.description.trim() === "" ? null : values.description,
    };

    // Обновляем MobX-стор (внутри action)
    category.update(updatedData);

    const normalizedValues = {
      name: updatedData.name,
      description: updatedData.description ?? "",
    };

    form.setInitialValues(normalizedValues);
    form.resetDirty(normalizedValues);
  };

  /* Функция вызова модального окна подтверждения */
  const openDeleteModal = () =>
    modals.openConfirmModal({
      title: "Удаление категории",
      centered: true,
      children: (
        <Text size="sm">
          Вы уверены, что хотите удалить категорию <b>«{currentName}»</b>? Это
          действие нельзя отменить.
        </Text>
      ),
      labels: { confirm: "Удалить", cancel: "Отмена" },
      confirmProps: { color: "red" },
      onConfirm: () => remove(category.id),
    });

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder mb="1rem">
      <form onSubmit={form.onSubmit(handleSave)}>
        <Stack gap="md">
          <TextInput
            label="Название категории"
            placeholder="Введите название"
            withAsterisk
            disabled={busy}
            key={form.key("name")}
            {...form.getInputProps("name")}
          />

          <Textarea
            label="Описание"
            placeholder="Подробное описание категории..."
            autosize
            minRows={4}
            maxRows={10}
            disabled={busy}
            key={form.key("description")}
            {...form.getInputProps("description")}
          />

          <Group justify="space-between" mt="xs">
            <Tooltip label="Удалить категорию" withArrow>
              <ActionIcon
                type="button"
                variant="light"
                color="red"
                size="lg"
                aria-label="Удалить категорию"
                disabled={busy}
                onClick={openDeleteModal}
              >
                <IconTrash size={18} stroke={1.5} />
              </ActionIcon>
            </Tooltip>

            <Group gap="xs">
              <Button
                type="button"
                variant="default"
                leftSection={<IconArrowBackUp size={18} stroke={1.5} />}
                disabled={busy || !form.isDirty()}
                onClick={() => form.reset()}
              >
                Отмена
              </Button>

              <Button
                type="submit"
                leftSection={<IconCheck size={18} stroke={2} />}
                disabled={busy || !form.isDirty()}
              >
                Сохранить
              </Button>
            </Group>
          </Group>
        </Stack>
      </form>
    </Card>
  );
});
PromptCategoryCard.displayName = "PromptCategoryCard";
