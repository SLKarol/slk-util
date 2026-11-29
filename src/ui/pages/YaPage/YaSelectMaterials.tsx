import { Group } from "@mantine/core";

import { ListMedia } from "@renderer/widgets/shared/ui";
import {
  CountSelectYandexMedia,
  DownloadTopic,
  InputUrl,
  YaListMedia,
  YaPager,
} from "@renderer/widgets/yaplakal/ui/select-material";

import commonStyles from "@renderer-shared/ui/containers.module.css";

/**
 * Раздел выбора материалов.
 */
export const YaSelectMaterials = () => {
  return (
    <div className={commonStyles.containerTabContent}>
      <Group gap="xs" align="flex-end" mb="1rem">
        <InputUrl />
        <DownloadTopic />
      </Group>
      <CountSelectYandexMedia />
      <YaPager />
      <div className={commonStyles.containerOverFlow}>
        <ListMedia>
          <YaListMedia />
        </ListMedia>
      </div>
      <YaPager />
    </div>
  );
};
