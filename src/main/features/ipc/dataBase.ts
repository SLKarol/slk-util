import { type IpcMainEvent } from "electron";

import { CHANNELS } from "@shared/ipc/channels";
import { getDatabase } from "@main/shared/db";
import { modelPresetRepository } from "@main/entities/model-preset";
import { promptCategoryRepository } from "@main/entities/prompt-category";
import {
  type RequestDbRowsPayload,
  type CreateDbRowPayload,
  type UpdateDbRowPayload,
  type DeleteDbRowPayload,
} from "@shared/lib/types/dataTable";

export const dataBaseHandlers = {
  [CHANNELS.REQUEST_DB_ROWS]: (
    ipcMainEvent: IpcMainEvent,
    { tableName, where }: RequestDbRowsPayload,
  ) => {
    let rows: unknown[] = [];
    try {
      switch (tableName) {
        case "prompt_categories":
          rows = promptCategoryRepository.getAll();
          break;
        case "model_presets":
          let categoryId: number | undefined;
          if (where && "category_id" in where) {
            categoryId = where.category_id as number;
          }
          rows = modelPresetRepository.getAll(categoryId);
          break;
        default:
          console.warn(`Unknown table name: ${tableName}`);
      }
      ipcMainEvent.reply(CHANNELS.RECEIVE_DB_ROWS, { tableName, rows });
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        channel: CHANNELS.REQUEST_DB_ROWS,
        error,
      });
    }
  },
  [CHANNELS.CREATE_DB_ROW]: (
    ipcMainEvent: IpcMainEvent,
    { data, tableName }: CreateDbRowPayload,
  ) => {
    try {
      switch (tableName) {
        case "prompt_categories": {
          const newRow = promptCategoryRepository.create(data);
          ipcMainEvent.reply(CHANNELS.RECEIVE_CREATE_DB_ROW, {
            tableName,
            row: newRow,
          });
          break;
        }
        case "model_presets": {
          const newRow = modelPresetRepository.create(data);
          ipcMainEvent.reply(CHANNELS.RECEIVE_CREATE_DB_ROW, {
            tableName,
            row: newRow,
          });
          break;
        }
        default:
          const message = `Unknown table name: ${tableName}`;
          ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
            channel: CHANNELS.CREATE_DB_ROW,
            error: { message },
          });
      }
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        channel: CHANNELS.CREATE_DB_ROW,
        error,
      });
    }
  },
  [CHANNELS.UPDATE_DB_ROW]: (
    ipcMainEvent: IpcMainEvent,
    { data, id, tableName }: UpdateDbRowPayload,
  ) => {
    try {
      switch (tableName) {
        case "prompt_categories": {
          const updated = promptCategoryRepository.update(id, data);
          ipcMainEvent.reply(CHANNELS.RECEIVE_UPDATE_DB_ROW, {
            tableName,
            updated,
          });
        }
        case "model_presets": {
          const updated = modelPresetRepository.update(id, data);
          ipcMainEvent.reply(CHANNELS.RECEIVE_UPDATE_DB_ROW, {
            tableName,
            updated,
            id,
          });
        }
        default:
          const message = `Unknown table name: ${tableName}`;
          ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
            channel: CHANNELS.UPDATE_DB_ROW,
            error: { message },
          });
      }
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        channel: CHANNELS.UPDATE_DB_ROW,
        error,
      });
    }
  },
  [CHANNELS.DELETE_DB_ROW]: (
    ipcMainEvent: IpcMainEvent,
    { id, tableName }: DeleteDbRowPayload,
  ) => {
    try {
      switch (tableName) {
        case "prompt_categories": {
          promptCategoryRepository.remove(id);
          ipcMainEvent.reply(CHANNELS.RECEIVE_DELETE_DB_ROW, {
            tableName,
            id,
          });
        }
        case "model_presets": {
          modelPresetRepository.remove(id);
          ipcMainEvent.reply(CHANNELS.RECEIVE_DELETE_DB_ROW, {
            tableName,
            id,
          });
        }
        default:
          const message = `Unknown table name: ${tableName}`;
          ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
            channel: CHANNELS.DELETE_DB_ROW,
            error: { message },
          });
      }
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        channel: CHANNELS.DELETE_DB_ROW,
        error,
      });
    }
  },
  [CHANNELS.GET_PROMPTS_HOLYDAY]: (ipcMainEvent: IpcMainEvent) => {
    try {
      const db = getDatabase();
      const stmt = db.prepare(`
  SELECT 
    mp.* 
  FROM model_presets mp
  INNER JOIN prompt_categories pc ON mp.category_id = pc.id
  WHERE pc.name = ?
`);

      const presets = stmt.all("holidays");
      ipcMainEvent.reply(CHANNELS.RECEIVE_DB_ROWS, {
        tableName: "model_presets",
        rows: presets,
      });
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        channel: CHANNELS.GET_PROMPTS_HOLYDAY,
        error,
      });
    }
  },
  [CHANNELS.GET_PROMPTS_POEMS]: (ipcMainEvent: IpcMainEvent) => {
    try {
      const db = getDatabase();
      const stmt = db.prepare(`
  SELECT 
    mp.* 
  FROM model_presets mp
  INNER JOIN prompt_categories pc ON mp.category_id = pc.id
  WHERE pc.name = ?
`);

      const presets = stmt.all("poems");
      ipcMainEvent.reply(CHANNELS.RECEIVE_DB_ROWS, {
        tableName: "model_presets",
        rows: presets,
      });
    } catch (error) {
      console.error("Error:", error);
      ipcMainEvent.reply(CHANNELS.ERROR_MAIN, {
        channel: CHANNELS.GET_PROMPTS_POEMS,
        error,
      });
    }
  },
};
