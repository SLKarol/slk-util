import { Toolbar, Modal, TextInput, Button, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useForm } from "@mantine/form";
import { IconFolderPlus } from "@tabler/icons-react";

import { usePromptsRootStore } from "@renderer/providers/prompts";

/**
 * Кнопка для добавления новой категории промптов
 */
export const PromptsAddCategory = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const {
    categoriesStore: { addCategoryPrompt },
  } = usePromptsRootStore();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
    },
    validate: {
      name: (value) =>
        value.trim().length > 0 ? null : "Введите название категории",
    },
  });

  const handleClose = () => {
    form.reset();
    close();
  };

  const handleSubmit = form.onSubmit((values) => {
    addCategoryPrompt({ name: values.name.trim() });
    handleClose();
  });

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleClose}
        title="Добавить категорию"
        centered
      >
        <form onSubmit={handleSubmit}>
          <TextInput
            label="Название категории"
            placeholder="Например: Работа"
            required
            data-autofocus
            key={form.key("name")}
            {...form.getInputProps("name")}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={handleClose}>
              Отмена
            </Button>
            <Button type="submit">Создать</Button>
          </Group>
        </form>
      </Modal>

      <Toolbar.Toggle component="button" onClick={open}>
        <IconFolderPlus size="100%" />
      </Toolbar.Toggle>
    </>
  );
};
