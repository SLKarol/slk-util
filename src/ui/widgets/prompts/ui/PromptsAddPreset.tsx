import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import {
  Toolbar,
  Modal,
  TextInput,
  Button,
  Group,
  Grid,
  Textarea,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useForm } from "@mantine/form";
import { IconFolderPlus } from "@tabler/icons-react";

import classes from "@renderer-shared/ui/fixMouseCursor.module.css";

import { usePromptsRootStore } from "@renderer/providers/prompts";
import { SelectOllamaModels } from "./SelectOllamaModels";

/**
 * Кнопка для добавления нового промпта
 */
export const PromptsAddPreset = observer(() => {
  const [opened, { open, close }] = useDisclosure(false);
  const {
    promptPresets: { addPromptTemplate, loadData },
    selectedCategory: { selectedEntityId },
  } = usePromptsRootStore();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      base_model: "",
      prompt: "",
    },
    validate: {
      name: (value) =>
        value.trim().length > 0 ? null : "Введите название категории",
      base_model: (value) =>
        value.trim().length > 0 ? null : "Выберете модель",
      prompt: (value) =>
        value.trim().length > 0 ? null : "Введите шаблон промпта",
    },
  });

  useEffect(() => {
    const unsubscribeReceiveCreateDbRow = window.electronAPI.receiveCreateDbRow(
      (addedRow) => {
        if (addedRow.tableName === "model_presets" && selectedEntityId) {
          const categoryId = Number.parseInt(selectedEntityId, 10);
          if (!Number.isNaN(categoryId)) loadData(categoryId);
        }
      },
    );

    return () => {
      unsubscribeReceiveCreateDbRow();
    };
  }, [selectedEntityId]);

  const handleClose = () => {
    form.reset();
    close();
  };

  const handleSubmit = form.onSubmit(({ base_model, name, prompt }) => {
    addPromptTemplate({
      name: name.trim(),
      prompt: prompt.trim(),
      base_model,
      category_id: Number.parseInt(selectedEntityId, 10),
    });
    handleClose();
  });

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleClose}
        title="Добавить шаблон промпта"
        centered
        size="lg"
      >
        <form onSubmit={handleSubmit}>
          <Grid gap="xs">
            <Grid.Col span={6}>
              <TextInput
                label="Название пресета"
                placeholder="Введите название"
                withAsterisk
                key={form.key("name")}
                {...form.getInputProps("name")}
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <SelectOllamaModels
                key={form.key("base_model")}
                withAsterisk
                {...form.getInputProps("base_model")}
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <Textarea
                label="Шаблон промпта"
                placeholder="Шаблон промпта для модели..."
                autosize
                withAsterisk
                minRows={4}
                maxRows={10}
                key={form.key("prompt")}
                {...form.getInputProps("prompt")}
              />
            </Grid.Col>
          </Grid>

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={handleClose}>
              Отмена
            </Button>
            <Button type="submit">Создать</Button>
          </Group>
        </form>
      </Modal>

      <Toolbar.Toggle
        component="button"
        onClick={open}
        className={classes.button}
        disabled={!selectedEntityId}
      >
        <IconFolderPlus size="100%" />
      </Toolbar.Toggle>
    </>
  );
});
PromptsAddPreset.displayName = "PromptsAddPreset";
