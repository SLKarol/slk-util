// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import {
  dataTableAPI,
  errorAPI,
  holidaysAPI,
  mediaAPI,
  menuAPI,
  messagesAPI,
  ollamaAPI,
  redditAPI,
  requestsAPI,
  settingsAPI,
  stihiRuAPI,
  telegramAPI,
  tunnelAPI,
  yapAPI,
} from "./preload/handlers";
import { contextBridge } from "electron";

import { type ElectronAPI } from "@shared/lib/types/electron-api";

/**
 * Экспонирование интерфейса `electronAPI` в контекст рендер-процесса.
 * 
 * Используется `contextBridge.exposeInMainWorld` для безопасного доступа к методам главного процесса.
 * Все API объединяются в один объект и приводятся к типу `ElectronAPI`, определённому в общих типах.

* @remarks
 * Этот механизм защищает рендер-процесс от прямого доступа к `remote` модулям Electron,
 * что повышает безопасность приложения.
 */
contextBridge.exposeInMainWorld("electronAPI", {
  ...dataTableAPI,
  ...errorAPI,
  ...holidaysAPI,
  ...menuAPI,
  ...messagesAPI,
  ...ollamaAPI,
  ...requestsAPI,
  ...settingsAPI,
  ...stihiRuAPI,
  ...tunnelAPI,
  ...yapAPI,
  ...mediaAPI,
  ...telegramAPI,
  ...redditAPI,
} as ElectronAPI);
