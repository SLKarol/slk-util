import { observer } from "mobx-react-lite";

import { useYaPlakalRuRootStore } from "@renderer/providers/ya-plakal/useYaplakalRootStore";

import { CountSelect } from "@renderer/widgets/shared/ui";

/**
 * Сколько юзер выбрал картинок?
 */
export const CountSelectYandexMedia = observer(() => {
  const {
    itemsToSend: { countSelected },
  } = useYaPlakalRuRootStore();

  return <CountSelect ml="auto" count={countSelected} />;
});
CountSelectYandexMedia.displayName = "CountSelectYandexMedia";
