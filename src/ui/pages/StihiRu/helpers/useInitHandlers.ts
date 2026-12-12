import { useEffect } from "react";
import { notifications } from "@mantine/notifications";

import { getGroupPoemsFromHtmlString } from "@shared/lib/helpers/getGroupPoemsFromHtmlString";
import { parseStringToHTML } from "@shared/lib/helpers/parseStringToHTML";
import { type ReceiveText } from "@shared/lib/types/electron-api";
import { type ModelPreset } from "@shared/lib/types/model-preset";

import { checkUrlStihiList } from "@renderer-features/stihi-ru/lib/checkUrlStihiList";

import { useStihiRuRootStore } from "@renderer/providers/stihi-ru/useStihiRuRootStore";

/**
 * Инициализация обработчиков событий от главного процесса
 */
export const useInitHandlers = () => {
  const {
    listChaptersStore: { handleChaptersData },
    stihiRuPoemsStore: { handlePoemsData },
    stihiRuBanAuthorsStore: { setTotalBannedCount, loadArrayBadAuthors },
    stihiRuUiStore: { setBrowserProcessName },
    reactionPoems: { onReceiveSetting, onResponseReaction, setGeneratedPrompt },
    promptPresets: { saveData },
    selectedPropmtPreset: { setSelectedEntityId },
  } = useStihiRuRootStore();

  // Настроить обработчики событий запросов к сети
  useEffect(() => {
    window.electronAPI.requestBanAuthorsCount();
    window.electronAPI.fetchSettings();

    const unsubscribeOnReceiveText = window.electronAPI.onReceiveText(
      ({ requestParam, textContent }: ReceiveText) => {
        if (checkUrlStihiList(requestParam as string)) {
          handleChaptersData(
            getGroupPoemsFromHtmlString(parseStringToHTML(textContent)),
          );
        }
      },
    );
    const unsubscribeOnReceiveBanAuthorsCount =
      window.electronAPI.receiveBanAuthorsCount((countBanAuthors) => {
        setTotalBannedCount(countBanAuthors);
      });
    const unsubscribeOnReceiveBanAuthors =
      window.electronAPI.onReceiveBanAuthors((arrayBanAuthors) => {
        loadArrayBadAuthors(arrayBanAuthors);
      });

    const unsubscribeOnReceiveSetting = window.electronAPI.onReceiveSetting(
      (settings) => {
        setBrowserProcessName(settings.browserProcessName);
        onReceiveSetting(settings);
      },
    );
    const unsubscribeOnReceiveOperationAuthor =
      window.electronAPI.onReceiveOperationAuthor(({ add, author }) => {
        notifications.show({
          title: add ? "Автор добавлен" : "Автор удалён",
          message: `${author} ${add ? "добавлен" : "удалён"} в(из) бан`,
        });
      });

    const unsubscribeReceiveReactionPoem =
      window.electronAPI.receiveReactionPoem(({ reaction, prompt }) => {
        onResponseReaction(reaction);
        setGeneratedPrompt(prompt);
      });

    const unsubscribeGetPoems = window.electronAPI.receivePoems((poems) => {
      handlePoemsData(poems);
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
    window.electronAPI.getPromptsPoems();

    return () => {
      unsubscribeOnReceiveText();
      unsubscribeOnReceiveBanAuthorsCount();
      unsubscribeOnReceiveBanAuthors();
      unsubscribeOnReceiveSetting();
      unsubscribeOnReceiveOperationAuthor();
      unsubscribeReceiveReactionPoem();
      unsubscribeGetPoems();
      unsubscribeReceiveDbRows();
    };
  }, []);
};
