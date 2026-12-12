import { Ollama } from "ollama";

import { getDefaultSettings } from "@main/features/lib/helpers";
import { UserDataFileManager } from "@main/features/UserDataFileManager";
import { type AppSettings } from "@shared/lib/types/app-settings";

/**
 * Глобальный экземпляр клиента Ollama.
 * Используется для кэширования соединения.
 */
let instance: Ollama | null = null;

/**
 * Текущий хост подключения к Ollama.
 * Используется для определения необходимости пересоздания клиента.
 */
let currentHost: string | null = null;

/**
 * Асинхронная промиса для ленивой инициализации клиента Ollama.
 * Гарантирует, что инициализация произойдёт только один раз.
 */
let pending: Promise<Ollama> | null = null;

/**
 * Асинхронно читает хост Ollama из файла настроек пользователя.
 * @returns Хост подключения к Ollama
 */
async function readOllamaHost(): Promise<string> {
  const settingsFile = new UserDataFileManager<AppSettings>(
    "settings.json",
    getDefaultSettings(),
  );
  const settingsData = await settingsFile.readData();
  return settingsData.ollama.host;
}

/**
 * Получает экземпляр клиента Ollama, инициализируя его при необходимости.
 * Использует ленивую инициализацию и кэширование экземпляра.
 * @returns Промис с экземпляром клиента Ollama
 */
export async function getOllama(): Promise<Ollama> {
  if (pending) return pending;

  pending = (async () => {
    const host = await readOllamaHost();

    if (!instance || currentHost !== host) {
      instance = new Ollama({ host });
      currentHost = host;
    }

    return instance;
  })();

  try {
    return await pending;
  } finally {
    pending = null;
  }
}

/**
 * Сбрасывает глобальное состояние клиента Ollama.
 * Очищает кэшированный экземпляр, текущий хост и промиса инициализации.
 */
export function resetOllama(): void {
  instance = null;
  currentHost = null;
  pending = null;
}
