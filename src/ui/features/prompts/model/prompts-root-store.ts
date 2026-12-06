import { PromptCategoriesStore } from "@renderer-features/model/prompt-categories";

/**
 * Модель данных для управления корневым хранилищем промптов
 */
export class PromptsRootStore {
  /**
   * Список категорий промптов
   */
  categoriesStore: PromptCategoriesStore;

  constructor() {
    this.categoriesStore = new PromptCategoriesStore();
  }
}
