import { Container, Flex } from "@mantine/core";

import {
  InputTemplatePromptPoems,
  InputTemplatePromptPoemsMyMind,
  InputTemplatePromptPoemsNeuro,
  OpenersPoemReview,
  SettingsFormTemplatePrompt,
} from "@renderer/widgets/settings/ui";
import { SaveSettings } from "@renderer/widgets/shared/ui";

import classes from "./SettingsPromptTemplate.module.css";

/**
 * Форма настроек промптов
 */
export const SettingsPromptTemplate = () => {
  return (
    <Container size="lg" pb="1rem" h="100%" className={classes.container}>
      <SettingsFormTemplatePrompt>
        <OpenersPoemReview />
        <InputTemplatePromptPoems />
        <InputTemplatePromptPoemsMyMind />
        <InputTemplatePromptPoemsNeuro />
        <Flex gap="1rem">
          <SaveSettings />
        </Flex>
      </SettingsFormTemplatePrompt>
    </Container>
  );
};
