import { Button } from "@mantine/core";
import { IconFileDownloadFilled } from "@tabler/icons-react";

export const ButtonSaveForUBlock = () => {
  return (
    <Button
      leftSection={<IconFileDownloadFilled size={14} />}
      onClick={window.electronAPI.saveBansAsUblock}
      m="auto"
    >
      Сохранить для uBlock
    </Button>
  );
};
