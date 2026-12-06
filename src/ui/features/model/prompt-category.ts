import { makeAutoObservable } from "mobx";

import { type PromptCategory } from "@shared/lib/types/prompt-category";

/**
 * Модель данных категории промпта.
 * Реализует интерфейс PromptCategory для обеспечения типизации.
 */
export class PromptCategoryStore implements PromptCategory {
  id: number;
  name: string;
  description: string | null;

  constructor(data: PromptCategory) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;

    // makeAutoObservable автоматически пометит все свойства как observable
    // и методы как actions.
    makeAutoObservable(this, {
      id: false, // <-- убирает observable с id
    });
  }

  update({ description = "", name = "" }: Partial<PromptCategory>) {
    this.name = name;
    this.description = description;

    window.electronAPI.updateDbRow({
      tableName: "prompt_categories",
      id: this.id,
      data: { description: this.description, name: this.name },
    });
  }
}
