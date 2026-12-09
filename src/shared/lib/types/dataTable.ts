import type {
  CreateModelPresetDto,
  ModelPreset,
  UpdateModelPresetDto,
} from "./model-preset";
import type {
  CreatePromptCategoryDto,
  PromptCategory,
  UpdatePromptCategoryDto,
} from "./prompt-category";

/**
 * Фильтр точного совпадения по полям сущности T.
 * Пример для ModelPreset: { category_id: 1 } или { base_model: "llama3" }
 */
export type DbWhereFilter<T> = {
  /* Опциональные поля для фильтрации */
  [K in keyof T]?: T[K];
};

/* Карта соответствия таблиц БД и их TypeScript-интерфейсов */
export interface DbTablesMap {
  /* Таблица категорий промптов */
  prompt_categories: PromptCategory;
  /* Таблица пресетов моделей */
  model_presets: ModelPreset;
}

/**
 * Список имен таблиц базы данных.
 */
export type DbTableName = keyof DbTablesMap;

/* Типизированный payload для запроса строк */
export type RequestDbRowsPayload<K extends DbTableName = DbTableName> = {
  /* Имя целевой таблицы */
  tableName: K;
  /* Фильтр для выборки данных */
  where?: DbWhereFilter<DbTablesMap[K]>;
};

/**
 * Типизированный payload для создания новой строки в таблице.
 * Использует DTO из соответствующих файлов для обеспечения корректности входных данных.
 */
export type CreateDbRowPayload<K extends DbTableName = DbTableName> = {
  /** Имя целевой таблицы */
  tableName: K;
  /** Данные для создания новой записи (соответствуют DTO таблицы) */
  data: DbTablesMap[K] extends PromptCategory
    ? CreatePromptCategoryDto
    : DbTablesMap[K] extends ModelPreset
      ? CreateModelPresetDto
      : never;
};

/**
 * Представляет ответ с данными строк из таблицы.
 */
export interface TableRowsResponse {
  /* Имя таблицы */
  tableName: string;
  /* Массив данных строк */
  rows: unknown[];
}

/**
 * Представляет ответ с данными строки из таблицы.
 */
export interface TableRowResponse {
  /* Имя таблицы */
  tableName: string;
  /* Уcпешно обновилось? */
  updated: boolean;
  /** ID обновлённой записи */
  id: number;
}

/**
 * Типизированный payload для обновления существующей строки в таблице.
 * Требует ID записи для идентификации и объект с измененными полями.
 */
export type UpdateDbRowPayload<K extends DbTableName = DbTableName> = {
  /** Имя целевой таблицы */
  tableName: K;
  /** Уникальный идентификатор записи для обновления */
  id: number;
  /** Данные для обновления (соответствуют Partial DTO таблицы) */
  data: DbTablesMap[K] extends PromptCategory
    ? UpdatePromptCategoryDto
    : DbTablesMap[K] extends ModelPreset
      ? UpdateModelPresetDto
      : never;
};

export type DeleteDbRowPayload<K extends DbTableName = DbTableName> = {
  /** Имя целевой таблицы */
  tableName: K;
  /** Уникальный идентификатор записи для удаления */
  id: number;
};

export interface DeleteDbRowResponse<K extends DbTableName = DbTableName> {
  /** Имя целевой таблицы */
  tableName: K;
  /** Уникальный идентификатор записи для удаления */
  id: number;
}
