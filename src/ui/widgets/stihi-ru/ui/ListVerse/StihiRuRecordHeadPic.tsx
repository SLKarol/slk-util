import { IconBan } from "@tabler/icons-react";
import { observer } from "mobx-react-lite";

import { useStihiRuRootStore } from "@renderer/providers/stihi-ru/useStihiRuRootStore";

type Props = {
  /**
   * Идентификатор автора
   */
  authorId: string;
};

/**
 * Картинка, что автор забанен
 */
export const StihiRuRecordHeadPic = observer(({ authorId }: Props) => {
  const {
    stihiRuBanAuthorsStore: { bannedAuthors },
  } = useStihiRuRootStore();
  if (bannedAuthors.has(authorId)) return <IconBan size={14} />;
});
StihiRuRecordHeadPic.displayName = "StihiRuRecordHeadPic";
