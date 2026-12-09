import { getDatabase } from "@main/shared/db";
import {
  type CreateModelPresetDto,
  type ModelPreset,
  type UpdateModelPresetDto,
} from "@shared/lib/types/model-preset";

/**
 * Репозиторий для управления системными параметрами и пресетами моделей Ollama (таблица `model_presets`).
 */
class ModelPresetRepository {
  /**
   * Создает новый пресет модели.
   *
   * @param data Параметры пресета.
   * @returns Созданный пресет или `null`, если имя пустое, дублируется или указан несуществующий `category_id`.
   */
  public create(data: CreateModelPresetDto): ModelPreset | null {
    const normalizedName = data.name.trim();
    if (!normalizedName) return null;

    const serializedStop = Array.isArray(data.stop_sequences)
      ? JSON.stringify(data.stop_sequences)
      : (data.stop_sequences ?? null);

    const db = getDatabase();

    try {
      const stmt = db.prepare(`
        INSERT INTO model_presets (
          category_id,
          name,
          prompt,
          base_model,
          system_prompt,
          temperature,
          top_p,
          top_k,
          repeat_penalty,
          num_ctx,
          num_predict,
          seed,
          stop_sequences
        ) VALUES (
          @category_id,
          @name,
          @prompt,
          @base_model,
          @system_prompt,
          @temperature,
          @top_p,
          @top_k,
          @repeat_penalty,
          @num_ctx,
          @num_predict,
          @seed,
          @stop_sequences
        )
      `);

      const info = stmt.run({
        category_id: data.category_id ?? null,
        name: normalizedName,
        prompt: data.prompt.trim(),
        base_model: data.base_model?.trim() || null,
        system_prompt: data.system_prompt?.trim() ?? null,
        temperature: data.temperature ?? null,
        top_p: data.top_p ?? null,
        top_k: data.top_k ?? null,
        repeat_penalty: data.repeat_penalty ?? null,
        num_ctx: data.num_ctx ?? null,
        num_predict: data.num_predict ?? null,
        seed: data.seed ?? null,
        stop_sequences: serializedStop ?? null,
      });

      return this.getById(Number(info.lastInsertRowid));
    } catch (exceptionDb) {
      console.error(exceptionDb);
      return null;
    }
  }

  /**
   * Возвращает список пресетов.
   * Если передан `categoryId`, фильтрует записи по указанной категории.
   * Если `categoryId` не задан, возвращает все пресеты из таблицы.
   *
   * @param categoryId Необязательный идентификатор категории (`prompt_categories.id`).
   * @returns Массив пресетов со всеми полями.
   */
  public getAll(categoryId?: number): ModelPreset[] {
    const db = getDatabase();

    if (categoryId !== undefined) {
      return db
        .prepare(
          `SELECT * FROM model_presets WHERE category_id = ? ORDER BY name ASC`,
        )
        .all(categoryId) as ModelPreset[];
    }

    return db
      .prepare(`SELECT * FROM model_presets ORDER BY name ASC`)
      .all() as ModelPreset[];
  }

  /**
   * Возвращает пресет по его идентификатору.
   *
   * @param id Идентификатор пресета.
   * @returns Объект пресета или `null`, если не найден.
   */
  public getById(id: number): ModelPreset | null {
    const db = getDatabase();
    const row = db
      .prepare(`SELECT * FROM model_presets WHERE id = ?`)
      .get(id) as ModelPreset | undefined;

    return row ?? null;
  }

  /**
   * Обновляет параметры существующего пресета.
   *
   * @param id Идентификатор пресета.
   * @param data Изменяемые поля.
   * @returns `true`, если запись обновлена; `false`, если не найдена или нарушены ограничения БД.
   */
  public update(id: number, data: UpdateModelPresetDto): boolean {
    const existing = this.getById(id);
    if (!existing) return false;

    const nextName = data.name !== undefined ? data.name.trim() : existing.name;
    if (!nextName) return false;

    let nextStop = existing.stop_sequences;
    if (data.stop_sequences !== undefined) {
      nextStop = Array.isArray(data.stop_sequences)
        ? JSON.stringify(data.stop_sequences)
        : data.stop_sequences;
    }

    const db = getDatabase();

    try {
      const info = db
        .prepare(
          `
          UPDATE model_presets
          SET
            category_id = @category_id,
            name = @name,
            prompt = @prompt,
            base_model = @base_model,
            system_prompt = @system_prompt,
            temperature = @temperature,
            top_p = @top_p,
            top_k = @top_k,
            repeat_penalty = @repeat_penalty,
            num_ctx = @num_ctx,
            num_predict = @num_predict,
            seed = @seed,
            stop_sequences = @stop_sequences
          WHERE id = @id
        `,
        )
        .run({
          id,
          category_id:
            data.category_id !== undefined
              ? data.category_id
              : existing.category_id,
          name: nextName,
          prompt: data.prompt ?? "",
          base_model:
            data.base_model !== undefined
              ? data.base_model?.trim() || null
              : existing.base_model,
          system_prompt:
            data.system_prompt !== undefined
              ? data.system_prompt
              : existing.system_prompt,
          temperature: data.temperature ?? existing.temperature ?? null,
          top_p: data.top_p ?? existing.top_p ?? null,
          top_k: data.top_k ?? existing.top_k ?? null,
          repeat_penalty:
            data.repeat_penalty ?? existing.repeat_penalty ?? null,
          num_ctx: data.num_ctx ?? existing.num_ctx ?? null,
          num_predict: data.num_predict ?? existing.num_predict ?? null,
          seed: data.seed !== undefined ? data.seed : (existing.seed ?? null),
          stop_sequences: nextStop ?? null,
        });

      return info.changes > 0;
    } catch {
      return false;
    }
  }

  /**
   * Удаляет пресет по идентификатору.
   *
   * @param id Идентификатор пресета.
   * @returns `true`, если пресет был найден и удален.
   */
  public remove(id: number): boolean {
    const db = getDatabase();
    const info = db.prepare(`DELETE FROM model_presets WHERE id = ?`).run(id);

    return info.changes > 0;
  }
}

/**
 * Используется для работы с таблицей `model_presets` в базе данных.
 */
export const modelPresetRepository = new ModelPresetRepository();
