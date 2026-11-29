import { TextInput } from "@mantine/core";
import { observer } from "mobx-react-lite";

import { useYaPlakalRuRootStore } from "@renderer/providers/ya-plakal/useYaplakalRootStore";
import { checkUrlTopic } from "@renderer/widgets/yaplakal/lib/helpers";

/**
 * Ввести адрес
 **/
export const InputUrl = observer(() => {
  const {
    selectMaterialStore: { setUrl, url, setWorking },
    collection: { clearCollection },
  } = useYaPlakalRuRootStore();

  return (
    <TextInput
      label="Введите адрес"
      placeholder="https://www.yaplakal.com/forum[N]/topic[ID].html"
      value={url}
      onChange={(e) => setUrl(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && checkUrlTopic(url)) {
          setWorking(true);
          clearCollection();
          window.electronAPI.fetchYaPlakalTopic(url);
        }
      }}
      flex={1}
      autoFocus
    />
  );
});
InputUrl.displayName = "InputUrl";
