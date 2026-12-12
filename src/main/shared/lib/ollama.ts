import { type Options } from "ollama";

import { type ModelPreset } from "@shared/lib/types/model-preset";

/**
 * Парсит строку с последовательностями остановки (stop sequences).
 * Поддерживает JSON-массивы, а также строки через запятую или переносы строк.
 * Возвращает массив строк или undefined, если последовательности отсутствуют.
 */
function parseStopSequences(raw: string | null): string[] | undefined {
  if (!raw?.trim()) return undefined;

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const list = parsed.map(String).filter(Boolean);
      return list.length > 0 ? list : undefined;
    }
  } catch {
    // Если в БД лежит строка через запятую или перенос строки, а не JSON-массив
  }

  const list = raw
    .split(/[\r\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return list.length > 0 ? list : undefined;
}

/**
 * Собирает и возвращает объект с параметрами для вызова Ollama API.
 * Использует предоставленный preset для настройки температуры, top_p, top_k,
 * penalty повторений, контекста, предсказаний, семени и последовательностей остановки.
 * @param preset - Настройки модели (опционально)
 * @returns Объект с параметрами Ollama Options или пустой объект
 */
export function buildOllamaOptions(
  preset?: ModelPreset | null,
): Partial<Options> {
  if (!preset) return {};

  const options: Partial<Options> = {};

  if (preset.temperature != null) options.temperature = preset.temperature;
  if (preset.top_p != null) options.top_p = preset.top_p;
  if (preset.top_k != null) options.top_k = preset.top_k;
  if (preset.repeat_penalty != null)
    options.repeat_penalty = preset.repeat_penalty;
  if (preset.num_ctx != null) options.num_ctx = preset.num_ctx;
  if (preset.num_predict != null) options.num_predict = preset.num_predict;
  if (preset.seed != null) options.seed = preset.seed;

  const stop = parseStopSequences(preset.stop_sequences);
  if (stop) options.stop = stop;

  return options;
}
