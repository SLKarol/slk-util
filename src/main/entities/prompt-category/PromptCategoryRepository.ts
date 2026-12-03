import { getDatabase } from "@main/shared/db";
import {
  type CreatePromptCategoryDto,
  type PromptCategory,
  type UpdatePromptCategoryDto,
} from "@shared/lib/types/prompt-category";

/**
 * Репозиторий для управления категориями промптов (таблица `prompt_categories`).
 */
class PromptCategoryRepository {
  /**
   * Создает новую категорию промптов.
   *
   * @param data Данные новой категории.
   * @returns Созданная категория с присвоенным `id` или `null`, если имя пустое или уже существует.
   */
  public create(data: CreatePromptCategoryDto): PromptCategory | null {
    const normalizedName = data.name.trim();
    if (!normalizedName) return null;

    const description = data.description?.trim() || null;
    const db = getDatabase();

    try {
      const stmt = db.prepare(`
        INSERT INTO prompt_categories (name, description)
        VALUES (@name, @description)
      `);

      const info = stmt.run({
        name: normalizedName,
        description,
      });

      return this.getById(Number(info.lastInsertRowid));
    } catch {
      return null;
    }
  }

  /**
   * Возвращает полный список всех категорий, отсортированный по названию.
   *
   * @returns Массив категорий.
   */
  public getAll(): PromptCategory[] {
    const db = getDatabase();
    return db
      .prepare(
        `SELECT id, name, description FROM prompt_categories ORDER BY name ASC`,
      )
      .all() as PromptCategory[];
  }

  /**
   * Возвращает категорию по её идентификатору.
   *
   * @param id Идентификатор категории.
   * @returns Объект категории или `null`, если не найдена.
   */
  public getById(id: number): PromptCategory | null {
    const db = getDatabase();
    const row = db
      .prepare(
        `SELECT id, name, description FROM prompt_categories WHERE id = ?`,
      )
      .get(id) as PromptCategory | undefined;

    return row ?? null;
  }

  /**
   * Обновляет существующую категорию.
   *
   * @param id Идентификатор категории.
   * @param data Поля для обновления.
   * @returns `true`, если запись была обновлена; `false`, если запись не найдена или имя занято.
   */
  public update(id: number, data: UpdatePromptCategoryDto): boolean {
    const existing = this.getById(id);
    if (!existing) return false;

    const nextName = data.name !== undefined ? data.name.trim() : existing.name;
    if (!nextName) return false;

    const nextDescription =
      data.description !== undefined
        ? data.description?.trim() || null
        : existing.description;

    const db = getDatabase();

    try {
      const info = db
        .prepare(
          `
          UPDATE prompt_categories
          SET name = @name, description = @description
          WHERE id = @id
        `,
        )
        .run({
          id,
          name: nextName,
          description: nextDescription,
        });

      return info.changes > 0;
    } catch {
      return false;
    }
  }

  /**
   * Удаляет категорию по идентификатору.
   * У связанных пресетов поле `category_id` автоматически сбросится в `NULL`.
   *
   * @param id Идентификатор категории.
   * @returns `true`, если категория была найдена и удалена.
   */
  public remove(id: number): boolean {
    const db = getDatabase();
    const info = db
      .prepare(`DELETE FROM prompt_categories WHERE id = ?`)
      .run(id);

    return info.changes > 0;
  }
}

/**
 * Используется для работы с таблицей `prompt_categories` в базе данных.
 */
export const promptCategoryRepository = new PromptCategoryRepository();
