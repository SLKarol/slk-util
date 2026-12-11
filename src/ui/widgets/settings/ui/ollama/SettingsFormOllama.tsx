import { type PropsWithChildren, useEffect } from "react";

import {
  SettingsOllamaFormProvider,
  useSettingsOllamaForm,
} from "../../providers";

/**
 * Форма настроек Ollama
 */
export const SettingsFormOllama = ({ children }: PropsWithChildren) => {
  const form = useSettingsOllamaForm({
    mode: "uncontrolled",
    initialValues: { host: "", model: { reviewOfPoems: "" } },
  });

  useEffect(() => {
    window.electronAPI.fetchSettings();

    const unsubscribe = window.electronAPI.onReceiveSetting((settings) => {
      form.setValues({
        host: settings.ollama?.host ?? "",
        model: {
          reviewOfPoems: settings.ollama?.model?.reviewOfPoems ?? "",
        },
      });
    });
    return unsubscribe;
  }, []);

  return (
    <SettingsOllamaFormProvider form={form}>
      <form
        onSubmit={form.onSubmit((formValues) => {
          window.electronAPI.saveSetting({
            key: "ollama",
            settings: formValues,
          });
        })}
      >
        {children}
      </form>
    </SettingsOllamaFormProvider>
  );
};
