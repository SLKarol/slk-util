import { makeAutoObservable } from "mobx";

import { PromptCategoriesStore } from "@renderer-features/model/prompt-categories";
import { PromptPresetsStore } from "@renderer-features/model/prompt-presets";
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

  /**
   * Шаблоны промптов
   */
  promptPresets: PromptPresetsStore;

  constructor() {
    this.categoriesStore = new PromptCategoriesStore();
    this.selectedCategory = new SelectedEntityIdStore();
    this.promptPresets = new PromptPresetsStore();

    makeAutoObservable(
      this,
      {
        categoriesStore: false,
        promptPresets: false,
        selectedCategory: false,
      },
      { autoBind: true },
    );
  }

  /**
   * Выбрать Катеогрию промптов
   * @param categoryId - Выбранный id категории промптов
   */
  onChangePromptCategory(categoryId: string | null) {
    if (categoryId === null) return;
    const categoryNumberId = Number.parseInt(categoryId, 10);
    if (Number.isNaN(categoryNumberId)) return;

    this.selectedCategory.setSelectedEntityId(categoryId);
    this.promptPresets.loadData(categoryNumberId);
  }

  /**
   * Описание выбранной категории промптов
   */
  get selectedPromptDescription() {
    const selectedCategoryPrompt = this.categoriesStore.categories.find(
      ({ id }) => `${id}` === this.selectedCategory.selectedEntityId,
    );
    return selectedCategoryPrompt?.description ?? "";
  }
}
