import { useEffect } from "react";

import { usePromptsRootStore } from "@renderer/providers/prompts";
import { type PromptCategory } from "@shared/lib/types/prompt-category";

/**
 * Инициализация обработчиков событий от главного процесса
 */
export const useInitHandlers = () => {
  const {
    categoriesStore: { loadData, saveData },
  } = usePromptsRootStore();

  useEffect(() => {
    loadData();

    const unsubscribeReceiveDbRows = window.electronAPI.receiveDbRows(
      (dataTableRows) => {
        if (dataTableRows.tableName === "prompt_categories") {
          saveData(dataTableRows.rows as PromptCategory[]);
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
      (updateResponse) => {
        if (updateResponse.tableName === "prompt_categories") {
          loadData();
        }
      },
    );

    const unsubscribeReceiveDeleteDbRow = window.electronAPI.receiveDeleteDbRow(
      (deleteResponse) => {
        if (deleteResponse.tableName === "prompt_categories") {
          loadData();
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
