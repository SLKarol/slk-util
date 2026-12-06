import { action, makeObservable, observable, computed } from "mobx";

import {
  type CreatePromptCategoryDto,
  type PromptCategory,
} from "@shared/lib/types/prompt-category";
import { PromptCategoryStore } from "./prompt-category";

/**
 * Модель данных для управления списком категорий промптов.
 * Реализует логику загрузки, добавления, обновления и удаления категорий.
 */
export class PromptCategoriesStore {
  /** Список категорий.
   */
  categories: PromptCategoryStore[] = [];
  /** Флаг состояния загрузки */
  busy: boolean = false;

  constructor() {
    makeObservable(this, {
      busy: observable,
      categories: observable,

      loadData: action,
      saveData: action,
      addCategoryPrompt: action,
      remove: action,

      arrayCategories: computed,
    });
  }

  /**
   * Устанавливает состояние загрузки в true.
   */
  loadData = () => {
    this.categories = [];
    window.electronAPI.requestDbRows({ tableName: "prompt_categories" });
    this.busy = true;
  };

  /**
   * Завершает загрузку и устанавливает новый список категорий.
   * @param data - Новый массив категорий из источника данных.
   */
  saveData = (data: PromptCategory[]) => {
    this.categories = data.map((category) => new PromptCategoryStore(category));
    this.busy = false;
  };

  /**
   * Добавляет новую категорию в список.
   */
  addCategoryPrompt = (data: CreatePromptCategoryDto) => {
    this.busy = true;
    window.electronAPI.createDbRow({
      data,
      tableName: "prompt_categories",
    });
  };

  /**
   * Удаляет категорию из списка по идентификатору.
   * @param id - Идентификатор категории для удаления.
   */
  remove = (id: number) => {
    this.busy = true;
    window.electronAPI.deleteDbRow({ id, tableName: "prompt_categories" });
  };

  get arrayCategories() {
    return this.categories.map((category) => ({
      value: `${category.id}`,
      label: category.name,
    }));
  }
}
