import { notifications } from "@mantine/notifications";
import { action, makeObservable, observable, computed } from "mobx";

import { PromptPresetStore } from "./prompt-preset";
import type {
  CreateModelPresetDto,
  ModelPreset,
} from "@shared/lib/types/model-preset";

export class PromptPresetsStore {
  /** Список шаблонов.*/
  presets: Map<number, PromptPresetStore> = new Map();
  /** Флаг состояния загрузки */
  busy: boolean = false;

  constructor() {
    makeObservable(this, {
      busy: observable,
      presets: observable,

      loadData: action,
      saveData: action,
      addPromptTemplate: action,
      remove: action,
      onUpdatePromptPreset: action,
      onDeletePromptPreset: action,

      promptTemplates: computed,
    });
  }

  /**
   * Устанавливает состояние загрузки в true.
   */
  loadData = (categoryId: number) => {
    this.presets.clear();
    window.electronAPI.requestDbRows({
      tableName: "model_presets",
      where: { category_id: categoryId },
    });
    this.busy = true;
  };

  /**
   * Завершает загрузку и устанавливает новый список категорий.
   * @param data - Новый массив категорий из источника данных.
   */
  saveData = (data: ModelPreset[]) => {
    data.forEach((promptPreset) => {
      this.presets.set(promptPreset.id, new PromptPresetStore(promptPreset));
    });

    this.busy = false;
  };

  /**
   * Добавляет новую категорию в список.
   */
  addPromptTemplate = (data: CreateModelPresetDto) => {
    this.busy = true;
    window.electronAPI.createDbRow({
      data,
      tableName: "model_presets",
    });
  };

  /**
   * Удаляет шаблон из списка по идентификатору.
   * @param id - Идентификатор категории для удаления.
   */
  remove = (id: number) => {
    this.busy = true;
    window.electronAPI.deleteDbRow({ id, tableName: "model_presets" });
  };

  /**
   * Возвращает список всех шаблонов промпта.
   * Массив, т.к. для UI
   */
  get promptTemplates() {
    return [...this.presets.values()];
  }

  /**
   * Обработчик сообщения о том, что шаблон промпта обновился
   */
  onUpdatePromptPreset = ({
    id,
    updated,
  }: {
    id: number;
    updated: boolean;
  }) => {
    const prompt = this.presets.get(id);
    if (!prompt) return;
    if (updated)
      notifications.show({ message: `${prompt.name} обновился в бд` });
  };

  /**
   * Обработчик сообщения о том, что шаблон промпта удалён из БД
   */
  onDeletePromptPreset = (id: number) => {
    const prompt = this.presets.get(id);
    if (!prompt) return;
    const promptName = prompt.name;
    this.presets.delete(id);
    notifications.show({ message: `${promptName} удалён из бд` });
  };
}
