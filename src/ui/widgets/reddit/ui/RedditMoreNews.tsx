import { observer } from "mobx-react-lite";

import { useRedditRootStore } from "@renderer/providers/reddit";
import { MoreDownload } from "@renderer/widgets/shared/ui";

export const RedditMoreNews = observer(() => {
  const {
    redditReceiveNextRecords,
    redditUserSelectedStore: { after },
    busy,
    mediaRecords,
  } = useRedditRootStore();

  if (mediaRecords.length > 0)
    return (
      <MoreDownload
        onClick={redditReceiveNextRecords}
        disabled={!after || busy}
      />
    );
  return null;
});
RedditMoreNews.displayName = "RedditMoreNews";
