import { makeAutoObservable } from "mobx";
import { ModelPreset } from "@shared/lib/types/model-preset";

/**
 * Стор для управления состоянием выбранного пресета модели.
 * Используется в интерфейсе настройки параметров генерации.
 */
export class PromptPresetStore implements ModelPreset {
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

  constructor(data: ModelPreset) {
    this.base_model = data.base_model;
    this.category_id = data.category_id;
    this.created_at = data.created_at;
    this.id = data.id;
    this.name = data.name;
    this.prompt = data.prompt;
    this.num_ctx = data.num_ctx;
    this.num_predict = data.num_predict;
    this.repeat_penalty = data.repeat_penalty;
    this.seed = data.seed;
    this.stop_sequences = data.stop_sequences;
    this.system_prompt = data.system_prompt;
    this.temperature = data.temperature;
    this.top_k = data.top_k;
    this.top_p = data.top_p;

    makeAutoObservable(
      this,
      {
        id: false, // <-- убирает observable с id
      },
      { autoBind: true },
    );
  }
  /**
   * Обновляет данные текущего пресета в сторе.
   * @param updates - Объект с новыми значениями для обновления
   */
  update = ({
    base_model = null,
    category_id = null,
    name = "",
    prompt = "",
    num_ctx,
    num_predict,
    repeat_penalty,
    seed = null,
    stop_sequences = null,
    system_prompt = null,
    temperature,
    top_k,
    top_p,
  }: Partial<ModelPreset>) => {
    this.base_model = base_model;
    this.category_id = category_id;
    this.name = name;
    this.prompt = prompt;
    this.num_ctx = num_ctx;
    this.num_predict = num_predict;
    this.repeat_penalty = repeat_penalty;
    this.seed = seed;
    this.stop_sequences = stop_sequences;
    this.system_prompt = system_prompt;
    this.temperature = temperature;
    this.top_k = top_k;
    this.top_p = top_p;

    window.electronAPI.updateDbRow({
      tableName: "model_presets",
      id: this.id,
      data: {
        base_model: this.base_model ?? "",
        category_id: this.category_id,
        name: this.name,
        prompt: this.prompt,
        num_ctx: this.num_ctx,
        num_predict: this.num_predict,
        repeat_penalty: this.repeat_penalty,
        seed: this.seed,
        stop_sequences: this.stop_sequences,
        system_prompt: this.system_prompt,
        temperature: this.temperature,
        top_k: this.top_k,
        top_p: this.top_p,
      },
    });
  };
}
