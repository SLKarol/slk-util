import { observer } from "mobx-react-lite";

import { CountSelect } from "@renderer/widgets/shared/ui";
import { useRedditRootStore } from "@renderer/providers/reddit";

/**
 * Сколько юзер выбрал картинок?
 */
export const CountSelectRedditMedia = observer(() => {
  const {
    itemsToSend: { countSelected },
  } = useRedditRootStore();
  return <CountSelect ml="auto" count={countSelected} />;
});
CountSelectRedditMedia.displayName = "CountSelectRedditMedia";
