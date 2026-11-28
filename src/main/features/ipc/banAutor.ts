import { dialog, type IpcMainEvent } from "electron";
import { writeFile } from "fs/promises";

import { bannedAuthorRepository } from "@main/entities/banned-author";
import { CHANNELS } from "@shared/ipc/channels";
import { type ReceiveOperationAuthor } from "@shared/lib/types/electron-api";

/**
 * Объект, содержащий обработчики IPC-событий для работы с заблокированными авторами.
 *
 * Каждый ключ соответствует определённому каналу (channel), по которому может быть отправлен запрос
 * из renderer-процесса.
 */
export const banAuthorHandlers = {
  /**
   * Обработчик для добавления автора в список заблокированных.
   */
  [CHANNELS.ADD_BAN_AUTHOR]: (event: IpcMainEvent, author: string) => {
    try {
      bannedAuthorRepository.add(author);
      event.reply(CHANNELS.RECEIVE_ON_OPERATION_AUTHOR, {
        add: true,
        author,
      } as ReceiveOperationAuthor);
    } catch (error) {
      console.error("Error:", error);
      event.reply(CHANNELS.ERROR_MAIN, {
        requestParam: CHANNELS.ADD_BAN_AUTHOR,
        error,
      });
    }
  },

  /**
   * Обработчик для удаления автора из списка заблокированных.
   */
  [CHANNELS.REMOVE_BAN_AUTHOR]: (event: IpcMainEvent, author: string) => {
    try {
      bannedAuthorRepository.remove(author);
      event.reply(CHANNELS.RECEIVE_ON_OPERATION_AUTHOR, {
        add: false,
        author,
      } as ReceiveOperationAuthor);
    } catch (error) {
      console.error("Error:", error);
      event.reply(CHANNELS.ERROR_MAIN, {
        requestParam: CHANNELS.REMOVE_BAN_AUTHOR,
        error,
      });
    }
  },

  /**
   * Обработчик для сохранения списка заблокированных авторов в файл для uBlock.
   */
  [CHANNELS.SAVE_BANS_AS_UBLOCK]: async (ipcMainEvent: IpcMainEvent) => {
    const result = await dialog.showSaveDialog({
      title: "Сохранить набор фильтров",
      defaultPath: "filters.txt",
      filters: [
        { name: "Текстовые файлы", extensions: ["txt"] },
        { name: "Все файлы", extensions: ["*"] },
      ],
    });

    // Проверяем, не отменил ли пользователь выбор
    if (result.canceled) {
      return false;
    }

    try {
      const bannedAuthors = bannedAuthorRepository.getAll();
      const newArray = bannedAuthors.map(
        (author) => `##li:has(a[href="/avtor/${author}"])`,
      );
      await writeFile(result.filePath, newArray.join("\n"), "utf-8");
      ipcMainEvent.reply(CHANNELS.SEND_POP_UP_MESSAGE, "Файл сохранён");
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.SEND_POP_UP_ERROR, "Файл не сохранён");
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        requestParam: CHANNELS.SAVE_BANS_AS_UBLOCK,
        error,
      });
    }
  },

  /**
   * Запрос количества забаненных авторов.
   * Возвращает количество забаненных авторов в ответе.
   */
  [CHANNELS.REQUEST_BAN_AUTHORS_COUNT]: (event: IpcMainEvent) => {
    try {
      const count = bannedAuthorRepository.getCount();
      event.reply(CHANNELS.RECEIVE_BAN_AUTHORS_COUNT, count);
    } catch (error) {
      console.error("Error:", error);
      event.reply(CHANNELS.ERROR_MAIN, {
        requestParam: CHANNELS.REQUEST_BAN_AUTHORS_COUNT,
        error,
      });
    }
  },
};
