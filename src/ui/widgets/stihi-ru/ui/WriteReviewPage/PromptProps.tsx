import { StihiSelectPromptPreset } from "./StihiSelectPromptPreset";

import styles from "./PromptProps.module.css";

/**
 * Свойства промпта
 */
export const PromptProps = () => {
  return (
    <div className={styles.container}>
      <StihiSelectPromptPreset />
    </div>
  );
};
