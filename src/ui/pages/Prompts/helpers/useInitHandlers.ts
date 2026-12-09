import { useEffect } from "react";

import { usePromptsRootStore } from "@renderer/providers/prompts";
import { type PromptCategory } from "@shared/lib/types/prompt-category";
import type { ModelPreset } from "@shared/lib/types/model-preset";

/**
 * Инициализация обработчиков событий от главного процесса
 */
export const useInitHandlers = () => {
  const {
    categoriesStore: { loadData, saveData },
    promptPresets: {
      saveData: savePresets,
      onUpdatePromptPreset,
      onDeletePromptPreset,
    },
  } = usePromptsRootStore();

  useEffect(() => {
    loadData();

    const unsubscribeReceiveDbRows = window.electronAPI.receiveDbRows(
      (dataTableRows) => {
        if (dataTableRows.tableName === "prompt_categories") {
          saveData(dataTableRows.rows as PromptCategory[]);
        }
        if (dataTableRows.tableName === "model_presets") {
          savePresets(dataTableRows.rows as ModelPreset[]);
        }
      },
    );

    const unsubscribeReceiveCreateDbRow = window.electronAPI.receiveCreateDbRow(
      (addedRow) => {
        if (addedRow.tableName === "prompt_categories") {
          loadData();
        }
      },
    );

    const unsubscribeReceiveUpdateDbRow = window.electronAPI.receiveUpdateDbRow(
      ({ id, tableName, updated }) => {
        switch (tableName) {
          case "prompt_categories":
            loadData();
            break;
          case "model_presets":
            onUpdatePromptPreset({ id, updated });
            break;
          default: {
            console.log("Неизвестная таблица обновилась.");
            break;
          }
        }
      },
    );

    const unsubscribeReceiveDeleteDbRow = window.electronAPI.receiveDeleteDbRow(
      ({ id, tableName }) => {
        switch (tableName) {
          case "prompt_categories":
            loadData();
            break;
          case "model_presets":
            onDeletePromptPreset(id);
            break;
          default: {
            console.log("Неизвестная таблица обновилась.");
            break;
          }
        }
      },
    );

    return () => {
      unsubscribeReceiveDbRows();
      unsubscribeReceiveCreateDbRow();
      unsubscribeReceiveUpdateDbRow();
      unsubscribeReceiveDeleteDbRow();
    };
  }, []);
};
