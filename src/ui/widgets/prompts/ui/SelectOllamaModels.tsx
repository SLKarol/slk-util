import { useEffect, useState } from "react";
import { Select, type SelectProps } from "@mantine/core";
import { type ComboboxData } from "@mantine/core/lib";

/**
 * Компонент выбора установленных моделей Ollama из выпадающего списка
 */
export const SelectOllamaModels = (props: SelectProps) => {
  const [selectOptions, setSelectOptions] = useState<ComboboxData<string>>([]);

  useEffect(() => {
    const unsubscribeOnResponseListOllamaModels =
      window.electronAPI.processOllamaModelListResponse((listModels) => {
        setSelectOptions(
          listModels.map((model) => ({ label: model.name, value: model.name })),
        );
      });

    window.electronAPI.listInstalledOllamaModels();

    return () => {
      unsubscribeOnResponseListOllamaModels();
    };
  }, []);

  return (
    <Select label="Установленные модели" data={selectOptions} {...props} />
  );
};
