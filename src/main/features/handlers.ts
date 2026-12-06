import { ipcMain } from "electron";

import { banAuthorHandlers } from "@main/features/ipc/banAutor";
import { holidaysHandlers } from "@main/features/ipc/holidays";
import { mediaHandlers } from "@main/features/ipc/media";
import { redditHandlers } from "@main/features/ipc/reddit";
import { requestHandlers } from "@main/features/ipc/request";
import { settingsHandlers } from "@main/features/ipc/settings";
import { stihiRuHandlers } from "@main/features/ipc/stihiRu";
import { initTelegramHandlers } from "@main/features/ipc/telegram";
import { wireGuardTunnelHandlers } from "@main/features/ipc/wireGuardTunnel";
import { yapHandlers } from "@main/features/ipc/yaplakal";
import { initOllamaHandlers } from "@main/features/ipc/ollama";
import { dataBaseHandlers } from "@main/features/ipc/dataBase";

/**
 * Регистрация обработчиков ipc.
 */
export async function registerHandlers() {
  // Записать в electronAPI обработчики запросов
  Object.entries(requestHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  // Записать в electronAPI обработчики настроек
  Object.entries(settingsHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  // Записать в electronAPI обработчики плохих авторов
  Object.entries(banAuthorHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  Object.entries(stihiRuHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  Object.entries(wireGuardTunnelHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  Object.entries(yapHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  Object.entries(mediaHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  const telegramHandlers = await initTelegramHandlers();
  Object.entries(telegramHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  Object.entries(redditHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  Object.entries(holidaysHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  // Записать в electronAPI обработчики запросов к ollama
  const ollamaHandlers = await initOllamaHandlers();
  Object.entries(ollamaHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });

  // Записать в electronAPI обработчики запросов к базе данных
  Object.entries(dataBaseHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });
}
