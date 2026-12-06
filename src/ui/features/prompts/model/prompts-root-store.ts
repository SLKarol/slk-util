import { PromptCategoriesStore } from "@renderer-features/model/prompt-categories";
import { SelectedEntityIdStore } from "@renderer-features/model/selected-entity-id";

/**
 * Модель данных для управления корневым хранилищем промптов
 */
export class PromptsRootStore {
  /**
   * Список категорий промптов
   */
  categoriesStore: PromptCategoriesStore;

  /**
   * Выбранная пользователем категория  
   */
  selectedCategory: SelectedEntityIdStore;

  constructor() {
    this.categoriesStore = new PromptCategoriesStore();
    this.selectedCategory = new SelectedEntityIdStore();
  }
}
