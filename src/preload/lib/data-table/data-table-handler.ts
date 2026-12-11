import { ipcRenderer, type IpcRendererEvent } from "electron";

import { CHANNELS } from "@shared/ipc/channels";
import { type ElectronAPI } from "@shared/lib/types/electron-api";
import {
  type DeleteDbRowResponse,
  type TableRowResponse,
  type TableRowsResponse,
} from "@shared/lib/types/dataTable";

/**
 * Создаёт объект с обработчиками событий праздников.
 */
export const createDataTableHandlers = () =>
  ({
    requestDbRows: (payload) =>
      ipcRenderer.send(CHANNELS.REQUEST_DB_ROWS, payload),
    receiveDbRows: (callback: (data: TableRowsResponse) => void) => {
      // Создаём функцию‑обёртку для подписки
      const subscription = (event: IpcRendererEvent, ...args: unknown[]) =>
        callback(args[0] as TableRowsResponse);

      // Подписываемся на событие
      ipcRenderer.on(CHANNELS.RECEIVE_DB_ROWS, subscription);

      // Возвращаем функцию отписки
      return () => {
        ipcRenderer.removeListener(CHANNELS.RECEIVE_DB_ROWS, subscription);
      };
    },

    createDbRow: (payload) => ipcRenderer.send(CHANNELS.CREATE_DB_ROW, payload),
    receiveCreateDbRow: (callback: (payload: TableRowResponse) => void) => {
      // Создаём функцию‑обёртку для подписки
      const subscription = (event: IpcRendererEvent, ...args: unknown[]) =>
        callback(args[0] as TableRowResponse);

      // Подписываемся на событие
      ipcRenderer.on(CHANNELS.RECEIVE_CREATE_DB_ROW, subscription);

      // Возвращаем функцию отписки
      return () => {
        ipcRenderer.removeListener(
          CHANNELS.RECEIVE_CREATE_DB_ROW,
          subscription,
        );
      };
    },

    updateDbRow: (payload) => ipcRenderer.send(CHANNELS.UPDATE_DB_ROW, payload),
    receiveUpdateDbRow: (callback: (payload: TableRowResponse) => void) => {
      // Создаём функцию‑обёртку для подписки
      const subscription = (event: IpcRendererEvent, ...args: unknown[]) =>
        callback(args[0] as TableRowResponse);

      // Подписываемся на событие
      ipcRenderer.on(CHANNELS.RECEIVE_UPDATE_DB_ROW, subscription);

      // Возвращаем функцию отписки
      return () => {
        ipcRenderer.removeListener(
          CHANNELS.RECEIVE_UPDATE_DB_ROW,
          subscription,
        );
      };
    },

    deleteDbRow: (payload) => ipcRenderer.send(CHANNELS.DELETE_DB_ROW, payload),
    receiveDeleteDbRow: (callback: (payload: DeleteDbRowResponse) => void) => {
      // Создаём функцию‑обёртку для подписки
      const subscription = (event: IpcRendererEvent, ...args: unknown[]) =>
        callback(args[0] as DeleteDbRowResponse);

      // Подписываемся на событие
      ipcRenderer.on(CHANNELS.RECEIVE_DELETE_DB_ROW, subscription);

      // Возвращаем функцию отписки
      return () => {
        ipcRenderer.removeListener(
          CHANNELS.RECEIVE_DELETE_DB_ROW,
          subscription,
        );
      };
    },

    getPromptsHolyday: () => ipcRenderer.send(CHANNELS.GET_PROMPTS_HOLYDAY),
    getPromptsPoems: () => ipcRenderer.send(CHANNELS.GET_PROMPTS_POEMS),
  }) as ElectronAPI;
