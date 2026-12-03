/**
 * Представляет категорию промптов в системе.
 */
export interface PromptCategory {
  /* Уникальный идентификатор категории */
  id: number;
  /* Название категории */
  name: string;
  /* Описание категории */
  description: string | null;
}

/**
 * Данные для создания новой категории промптов.
 */
export interface CreatePromptCategoryDto {
  /* Название категории */
  name: string;
  /* Описание категории */
  description?: string | null;
}

/**
 * Данные для обновления существующей категории промптов.
 */
export interface UpdatePromptCategoryDto {
  /* Название категории */
  name?: string;
  /* Описание категории */
  description?: string | null;
}
