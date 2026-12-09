import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import {
  Card,
  TextInput,
  Textarea,
  NumberInput,
  Group,
  Button,
  Grid,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconCheck, IconArrowBackUp } from "@tabler/icons-react";

import { type PromptPresetStore } from "@renderer-features/model/prompt-preset";
import { usePromptsRootStore } from "@renderer/providers/prompts";
import { ActionButtonDelete } from "@renderer/widgets/shared/ui";

import { SelectOllamaModels } from "./SelectOllamaModels";

import stylesCursor from "@renderer-shared/ui/fixMouseCursor.module.css";

type Props = {
  /**
   * Пресет модели
   */
  preset: PromptPresetStore;
};

/**
 * Карточка пресета модели
 */
export const PromptPresetCard = observer(({ preset }: Props) => {
  const {
    promptPresets: { busy, remove },
    selectedCategory: { selectedEntityId },
  } = usePromptsRootStore();

  // Читаем observable-поля на верхнем уровне рендера (внутри реактивного контекста observer)
  const {
    name: currentName,
    prompt: currentPrompt,
    system_prompt: currentDescription,
    base_model: currentBaseModel,
    temperature: currentTemperature,
    top_p: currentTopP,
    top_k: currentTopK,
    repeat_penalty: currentRepeatPenalty,
    num_ctx: currentNumCtx,
    num_predict: currentNumPredict,
    seed: currentSeed,
    stop_sequences: currentStopSequences,
  } = preset;

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: currentName,
      prompt: currentPrompt,
      system_prompt: currentDescription,
      base_model: currentBaseModel,
      temperature: currentTemperature,
      top_p: currentTopP,
      top_k: currentTopK,
      repeat_penalty: currentRepeatPenalty,
      num_ctx: currentNumCtx,
      num_predict: currentNumPredict,
      seed: currentSeed,
      stop_sequences: currentStopSequences,
    },
    validate: {
      name: (value) =>
        value.trim().length === 0 ? "Название не может быть пустым" : null,
      base_model: (value) =>
        value?.trim().length === 0
          ? "Базовая модель не может быть пустой"
          : null,
      prompt: (value) =>
        value.trim().length === 0 ? "Промпт не может быть пустым" : null,
      temperature: (value) =>
        value && (value < 0 || value > 2)
          ? "Температура должна быть от 0 до 2"
          : null,
      top_p: (value) =>
        value && (value < 0 || value > 1)
          ? "Top-P должен быть от 0 до 1"
          : null,
      top_k: (value) =>
        value && value < 1 ? "Top-K должен быть больше 0" : null,
      repeat_penalty: (value) =>
        value && value < 0 ? "Штраф за повторение должен быть >= 0" : null,
      num_ctx: (value) =>
        value && value < 256 ? "Размер контекста должен быть >= 256" : null,
      num_predict: (value) =>
        value && value < 1 ? "Количество токенов должно быть >= 1" : null,
      seed: (value) => (value && value < -1 ? "Seed должен быть >= -1" : null),
    },
  });

  // Синхронизируем форму, используя уже обычные строки (без обращения к стору внутри useEffect)
  useEffect(() => {
    const values = {
      name: currentName,
      prompt: currentPrompt,
      system_prompt: currentDescription,
      base_model: currentBaseModel,
      temperature: currentTemperature,
      top_p: currentTopP,
      top_k: currentTopK,
      repeat_penalty: currentRepeatPenalty,
      num_ctx: currentNumCtx,
      num_predict: currentNumPredict,
      seed: currentSeed,
      stop_sequences: currentStopSequences,
    };
    form.setInitialValues(values);
    form.setValues(values);
  }, [
    currentName,
    currentPrompt,
    currentDescription,
    currentBaseModel,
    currentTemperature,
    currentTopP,
    currentTopK,
    currentRepeatPenalty,
    currentNumCtx,
    currentNumPredict,
    currentSeed,
    currentStopSequences,
  ]);

  const handleSave = (values: typeof form.values) => {
    const updatedData = {
      name: values.name.trim(),
      prompt: values.prompt.trim(),
      category_id: Number.parseInt(selectedEntityId, 10),
      system_prompt: values.system_prompt,
      base_model: values.base_model,
      temperature: values.temperature,
      top_p: values.top_p,
      top_k: values.top_k,
      repeat_penalty: values.repeat_penalty,
      num_ctx: values.num_ctx,
      num_predict: values.num_predict,
      seed: values.seed,
      stop_sequences: values.stop_sequences,
    };

    // Обновляем MobX-стор (внутри action)
    preset.update(updatedData);

    const normalizedValues = {
      name: updatedData.name,
      prompt: updatedData.prompt ?? "",
      system_prompt: updatedData.system_prompt ?? "",
      base_model: updatedData.base_model ?? "",
      temperature: updatedData.temperature ?? 0.7,
      top_p: updatedData.top_p ?? 0.9,
      top_k: updatedData.top_k ?? 40,
      repeat_penalty: updatedData.repeat_penalty ?? 1.1,
      num_ctx: updatedData.num_ctx ?? 2048,
      num_predict: updatedData.num_predict ?? 256,
      seed: updatedData.seed ?? -1,
      stop_sequences: updatedData.stop_sequences ?? "",
    };

    form.setInitialValues(normalizedValues);
    form.resetDirty(normalizedValues);
  };

  const handleDelete = () => {
    remove(preset.id);
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder mb="1rem">
      <form onSubmit={form.onSubmit(handleSave)}>
        <Grid gap="xs">
          <Grid.Col span={6}>
            <TextInput
              label="Название пресета"
              placeholder="Введите название"
              withAsterisk
              disabled={busy}
              key={form.key("name")}
              {...form.getInputProps("name")}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <SelectOllamaModels
              withAsterisk
              disabled={busy}
              key={form.key("base_model")}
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
              disabled={busy}
              key={form.key("prompt")}
              {...form.getInputProps("prompt")}
            />
          </Grid.Col>

          <Grid.Col span={12}>
            <Textarea
              label="Системный промпт"
              placeholder="Системная инструкция для модели..."
              autosize
              minRows={4}
              maxRows={10}
              disabled={busy}
              key={form.key("system_prompt")}
              {...form.getInputProps("system_prompt")}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Температура (temperature)"
              placeholder="0.7"
              step={0.1}
              min={0}
              max={2}
              disabled={busy}
              key={form.key("temperature")}
              {...form.getInputProps("temperature", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Top-P"
              placeholder="0.9"
              step={0.1}
              min={0}
              max={1}
              disabled={busy}
              key={form.key("top_p")}
              {...form.getInputProps("top_p", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Top-K"
              placeholder="40"
              step={1}
              min={1}
              disabled={busy}
              key={form.key("top_k")}
              {...form.getInputProps("top_k", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Штраф за повторение (repeat_penalty)"
              placeholder="1.1"
              step={0.1}
              min={0}
              disabled={busy}
              key={form.key("repeat_penalty")}
              {...form.getInputProps("repeat_penalty", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Размер контекста (num_ctx)"
              placeholder="2048"
              step={256}
              min={256}
              disabled={busy}
              key={form.key("num_ctx")}
              {...form.getInputProps("num_ctx", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Количество токенов (num_predict)"
              placeholder="256"
              step={1}
              min={1}
              disabled={busy}
              key={form.key("num_predict")}
              {...form.getInputProps("num_predict", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Seed (-1 = случайный)"
              placeholder="-1"
              step={1}
              min={-1}
              disabled={busy}
              key={form.key("seed")}
              {...form.getInputProps("seed", { type: "input" })}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Textarea
              label="Стоп-последовательности (stop_sequences)"
              autosize
              minRows={2}
              maxRows={4}
              disabled={busy}
              key={form.key("stop_sequences")}
              {...form.getInputProps("stop_sequences")}
            />
          </Grid.Col>
        </Grid>
        <Group justify="space-between" mt="xs">
          <ActionButtonDelete
            onConfirm={handleDelete}
            message={`Вы уверены, что хотите удалить пресет "${preset.name}"?\nЭто действие необратимо.`}
          />

          <Group gap="xs">
            <Button
              type="button"
              variant="default"
              leftSection={<IconArrowBackUp size={18} stroke={1.5} />}
              disabled={busy || !form.isDirty()}
              onClick={() => form.reset()}
              className={stylesCursor.button}
            >
              Отмена
            </Button>

            <Button
              type="submit"
              leftSection={<IconCheck size={18} stroke={2} />}
              disabled={busy || !form.isDirty()}
              className={stylesCursor.button}
            >
              Сохранить
            </Button>
          </Group>
        </Group>
      </form>
    </Card>
  );
});

PromptPresetCard.displayName = "PromptPresetCard";
