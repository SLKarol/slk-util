import { exec } from "child_process";
import { type IpcMainEvent, shell } from "electron";
import { parse } from "node-html-parser";

import { BASE_URL_STIHI_RU } from "../lib/constants";
import {
  OPENER_POEM_REVIEW,
  POEM_MY_MIND_PATTERN,
  POEM_PATTERN,
  PROMPT_MY_MIND,
} from "@shared/lib/constants";

import { bannedAuthorRepository } from "@main/entities/banned-author";
import { modelPresetRepository } from "@main/entities/model-preset";
import { StihiTracker } from "@main/features/StihiTracker/StihiTracker";

import { CHANNELS } from "@shared/ipc/channels";
import { wait } from "@shared/lib/helpers/wait";
import {
  type IGenerateReaction,
  type IReseiveReaction,
  type IStatusAutoReadStihi,
} from "@shared/lib/types/stihi.types";
import type { AppSettings } from "@shared/lib/types/app-settings";
import { fetchHtml } from "@main/features/lib/helpers/fetch";
import { getPoemsFromHtmlDoc } from "@shared/lib/helpers/getPoemsFromHtmlDoc";
import { getOllama } from "@main/shared/lib/ollamaClient";
import { UserDataFileManager } from "../UserDataFileManager";
import { getDefaultSettings } from "../lib/helpers";
import { buildOllamaOptions } from "@main/shared/lib/ollama";

const stihiTracker = new StihiTracker();

/**
 * Объект, содержащий обработчики IPC-каналов для взаимодействия с сайтом "Стихи.ру".
 *
 * Каждый обработчик соответствует определённому каналу и выполняет действие,
 * связанное с открытием внешних ссылок на сайте "Стихи.ру" через системный браузер.
 */
export const stihiRuHandlers = {
  /**
   * Открывает в системном браузере страницу стихотворения на сайте "Стихи.ру".
   *
   * @param event - Событие IPC, передаваемое Electron. Не используется напрямую.
   * @param hrefPoem - Относительный путь к стихотворению (например, `/poems/12345`).
   */
  [CHANNELS.STIHI_OPEN_POEM]: (event: IpcMainEvent, hrefPoem: string) => {
    shell.openExternal(`${BASE_URL_STIHI_RU}${hrefPoem}`);
  },
  /**
   * Асинхронно открывает в системном браузере несколько стихотворений по заданным ссылкам.
   *
   * Открытие происходит последовательно: следующее стихотворение открывается только
   * после завершения открытия предыдущего. Это необходимо для соблюдения ограничений
   * безопасности и предотвращения спама запросов.
   *
   * @param _ - Событие IPC. Не используется.
   * @param hrefPoems - Массив относительных путей к стихотворениям.
   */
  [CHANNELS.STIHI_OPEN_ALL_POEMS]: async (
    _: IpcMainEvent,
    hrefPoems: string[],
  ) => {
    for (const link of hrefPoems) {
      // await гарантирует, что следующий шаг цикла начнется
      // только после разрешения текущего промиса
      await shell.openExternal(`${BASE_URL_STIHI_RU}${link}`);
      await wait();
    }
  },

  /**
   * Открывает в системном браузере страницу автора на сайте "Стихи.ру" по его ID.
   *
   * @param _ - Событие IPC. Не используется.
   * @param authorId - Идентификатор автора на сайте (например, `pushkin`).
   */
  [CHANNELS.STIHI_OPEN_AUTHOR]: (_: IpcMainEvent, authorId: string) => {
    shell.openExternal(`${BASE_URL_STIHI_RU}/avtor/${authorId}`);
  },

  /**
   * Запрашивает список стихотворений по указанному URL.
   *
   * @param _ - Событие IPC. Не используется.
   * @param url - Полный URL раздела стихотворений.
   */
  [CHANNELS.REQUEST_POEMS]: async (ipcMainEvent: IpcMainEvent, url: string) => {
    try {
      const htmlText = await fetchHtml(url);
      const rootPage = parse(htmlText);
      const poems = getPoemsFromHtmlDoc(rootPage as unknown as HTMLDocument);
      // Отправить список стихотворений для фронта
      ipcMainEvent.reply(CHANNELS.RECEIVE_POEMS, poems);
      // Вычислить: Кто из авторов забанен?
      const authorLogins = poems.map((poem) => poem.authorId);
      const bannedAuthors = bannedAuthorRepository.filterBanned(authorLogins);
      ipcMainEvent.reply(CHANNELS.RECEIVE_BAN_AUTHORS, bannedAuthors);
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        requestParam: CHANNELS.REQUEST_POEMS,
        error,
      });
    }
  },

  /**
   * Проверка, есть ли в запущенных процессах указанная программа.
   * @param ipcMainEvent - главный процесс
   * @param browserProgram - программа, которую нужно проверить
   */
  [CHANNELS.CHECK_BROWSER_PROGRAM_RUN]: (
    ipcMainEvent: IpcMainEvent,
    browserProgram: string,
  ) => {
    // chcp 65001 - устанавливает кодовую страницу UTF-8 для командной строки
    exec(`chcp 65001 && taskkill /im ${browserProgram} /f`, (error, stdout) => {
      if (error) {
        console.error(`Error: ${error.message}`);
        ipcMainEvent.reply(CHANNELS.SEND_POP_UP_ERROR, error.message);
        return;
      }
      if (stdout) {
        ipcMainEvent.reply(
          CHANNELS.SEND_POP_UP_MESSAGE,
          `Процесс ${browserProgram} найден: ${stdout}`,
        );
      }
    });
  },
  /**
   * Запускает автоматическое чтение стихов с сайта "Стихи.ру" с указанной даты.
   *
   * Если трекер уже запущен, отправляет сообщение с информацией о текущем трекере.
   * */
  [CHANNELS.START_STIHI_AUTO_READ]: (
    ipcMainEvent: IpcMainEvent,
    stringDate: string,
  ) => {
    const autoReadRun = stihiTracker.existTrackerDay;
    if (autoReadRun) {
      return ipcMainEvent.reply(
        CHANNELS.SEND_POP_UP_MESSAGE,
        `Трекер уже запущен. Он от ${autoReadRun}`,
      );
    }

    stihiTracker.setIpcMainEventForLog(ipcMainEvent);

    stihiTracker.startTrack(stringDate);
    const status: IStatusAutoReadStihi = {
      datePoems: stringDate,
      isAutoRead: true,
    };
    return ipcMainEvent.reply(CHANNELS.RECEIVE_STATUS_AUTO_READ_STIHI, status);
  },

  /**
   * Останавливает автоматическое чтение стихов с сайта "Стихи.ру" и отправляет обновлённый статус трекера.
   */
  [CHANNELS.STOP_STIHI_AUTO_READ]: (ipcMainEvent: IpcMainEvent) => {
    stihiTracker.stopTrack();
    return ipcMainEvent.reply(CHANNELS.RECEIVE_STATUS_AUTO_READ_STIHI, {
      datePoems: null,
      isAutoRead: false,
    } as IStatusAutoReadStihi);
  },

  [CHANNELS.REQUEST_REACTION_POEM]: async (
    ipcMainEvent: IpcMainEvent,
    { idPresetPrompt, textOfPoem, myIdea }: IGenerateReaction,
  ) => {
    ipcMainEvent.reply(CHANNELS.SEND_POP_UP_MESSAGE, "Генерация рецензии ...");
    try {
      /** Промпт, который генерит рецензию */
      const presetPrompt = modelPresetRepository.getById(idPresetPrompt);
      if (!presetPrompt) {
        return ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
          requestParam: CHANNELS.REQUEST_REACTION_POEM,
          error: { message: `Промпт c id ${idPresetPrompt} не найден` },
        });
      }

      if (!presetPrompt.base_model) {
        ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
          requestParam: CHANNELS.REQUEST_REACTION_POEM,
          error: {
            message: `Не задана базовая модель для промпта ${presetPrompt.name}`,
          },
        });
      }

      /** Менеджер файла для работы с настройками приложения.  */
      const settingsFile = new UserDataFileManager<AppSettings>(
        "settings.json",
        getDefaultSettings(),
      );
      const settingsData = await settingsFile.readData();

      /** "Открывашка" для текста рецензии */
      const opener =
        settingsData.templatesPrompts.listOpenersPoemReview[
          Math.floor(
            Math.random() *
              settingsData.templatesPrompts.listOpenersPoemReview.length,
          )
        ];
      let prompt = presetPrompt.prompt
        .replace(POEM_PATTERN, textOfPoem)
        .replace(
          OPENER_POEM_REVIEW,
          `Возможный зачин (можешь использовать его или выбрать другой): ${opener} ...`,
        );
      if (myIdea) {
        prompt = prompt
          .replace(
            PROMPT_MY_MIND,
            settingsData.templatesPrompts.myMindAboutPoems,
          )
          .replace(POEM_MY_MIND_PATTERN, myIdea);
      } else prompt = prompt.replace(PROMPT_MY_MIND, "");

      const options = buildOllamaOptions(presetPrompt);

      /** Получение оllama-элемента */
      const ollamaEntity = await getOllama();
      /** Генерация рецензии */
      const response = await ollamaEntity.generate({
        model: presetPrompt?.base_model ?? "",
        prompt,
        ...(presetPrompt?.system_prompt
          ? { system: presetPrompt.system_prompt }
          : {}),
        ...(Object.keys(options).length > 0 ? { options } : {}),
        stream: false, // Для получения полного ответа сразу
      });

      /** Отправка рецензии */
      ipcMainEvent.reply(CHANNELS.RECEIVE_REACTION_POEM, {
        reaction: response.response,
        prompt,
      } as IReseiveReaction);
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        requestParam: CHANNELS.REQUEST_REACTION_POEM,
        error,
      });
    }
  },
};
