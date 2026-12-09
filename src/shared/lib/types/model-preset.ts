/**
 * Представляет настройки модели для генерации текста.
 */
export interface ModelPreset {
  /* Уникальный идентификатор пресета */
  id: number;
  /* Идентификатор категории, к которой относится пресет */
  category_id: number | null;
  /* Название пресета */
  name: string;
  /* Шаблон промпта */
  prompt: string;
  /* Базовая модель, используемая в пресете */
  base_model: string | null;
  /* Системный промпт для модели */
  system_prompt: string | null;
  /* Коэффициент температуры для управления креативностью */
  temperature?: number;
  /* Параметр Top-P для фильтрации вероятностей */
  top_p?: number;
  /* Параметр Top-K для ограничения количества выбираемых токенов */
  top_k?: number;
  /* Штраф за повторение слов или фраз */
  repeat_penalty?: number;
  /* Максимальный размер контекстного окна */
  num_ctx?: number;
  /* Максимальное количество генерируемых токенов */
  num_predict?: number;
  /* Инициализирующее число для генератора случайных чисел */
  seed: number | null;
  /* Список последовательностей, при которых генерация должна остановиться */
  stop_sequences: string | null;
  /* Дата и время создания записи */
  created_at: string;
}

/**
 * Данные для создания нового пресета модели.
 */
export interface CreateModelPresetDto {
  /* Идентификатор категории */
  category_id: number | null;
  /* Название пресета */
  name: string;
  /** Шаблон промпта */
  prompt: string;
  /* Базовая модель */
  base_model: string;
  /* Системный промпт */
  system_prompt?: string | null;
  /* Коэффициент температуры */
  temperature?: number;
  /* Параметр Top-P */
  top_p?: number;
  /* Параметр Top-K */
  top_k?: number;
  /* Штраф за повторение */
  repeat_penalty?: number;
  /* Размер контекстного окна */
  num_ctx?: number;
  /* Количество генерируемых токенов */
  num_predict?: number;
  /* Инициализирующее число */
  seed?: number | null;
  /* Список стоп-последовательностей */
  stop_sequences?: string[] | string | null;
}

/**
 * Данные для обновления существующего пресета модели.
 */
export type UpdateModelPresetDto = Partial<CreateModelPresetDto>;
