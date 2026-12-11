import { useEffect } from "react";
import { notifications } from "@mantine/notifications";

import { useRootStore } from "@renderer/providers/useRootStore";
import { useYaPlakalRuRootStore } from "@renderer/providers/ya-plakal/useYaplakalRootStore";
import { type ModelPreset } from "@shared/lib/types/model-preset";

/**
 * Инициализация обработчиков событий от главного процесса
 */
export const useInitHandlers = () => {
  const {
    selectMaterialStore: { setWorking },
    pager: { setPagerValues },
    collection: { addMediaRecords, setUrlMediaRecord },
    setGroupSendFalse,
    promptPresets: { saveData },
    selectedPropmtPreset: { setSelectedEntityId },
  } = useYaPlakalRuRootStore();

  const {
    holidaysStore: { loadHolydays },
    mediaSendWatch: { setFileStatus },
  } = useRootStore();

  // Настроить обработчики событий от главного процесса
  useEffect(() => {
    // Подписка на получение топика
    const unsubscribeTopic = window.electronAPI.receiveYaPlakalTopic(
      ({ mediaInfo, pages }) => {
        setPagerValues(pages);
        addMediaRecords(mediaInfo);
        setWorking(false);
      },
    );

    // Подписка на получение медиа для топика
    const unsubscribeTopicMedia = window.electronAPI.receiveYaPlakalTopicMedia(
      (yapTopicMedia) => {
        setUrlMediaRecord(yapTopicMedia);
      },
    );

    // Подписка на ошибку
    const unsubscribeError = window.electronAPI.onErrorMain(() => {
      setWorking(false);
    });

    const unsubscribeFinishSendGroup =
      window.electronAPI.telegramBotSendGroupFinish(() => {
        setGroupSendFalse();
        notifications.show({ message: "Рассылка завершилась." });
      });

    const unsubscribeTelegramBotSendFileStatus =
      window.electronAPI.telegramBotSendFileStatus((payload) =>
        setFileStatus(payload),
      );

    window.electronAPI.receiveNamesOfHolidays();
    const unsubscribeResponseNamesOfHolidays =
      window.electronAPI.responseNamesOfHolidays((response) => {
        loadHolydays(response);
      });

    const unsubscribeReceiveDbRows = window.electronAPI.receiveDbRows(
      ({ rows, tableName }) => {
        if (tableName === "model_presets") {
          saveData(rows as ModelPreset[]);
          if (rows.length > 0) {
            setSelectedEntityId(`${(rows as ModelPreset[])[0].id}`);
          }
        }
      },
    );
    window.electronAPI.getPromptsHolyday();

    // Функция очистки
    return () => {
      unsubscribeTopic();
      unsubscribeTopicMedia();
      unsubscribeError();
      unsubscribeFinishSendGroup();
      unsubscribeTelegramBotSendFileStatus();
      unsubscribeResponseNamesOfHolidays();
      unsubscribeReceiveDbRows();
    };
  }, []);
};
