import { action, computed, makeObservable, observable } from "mobx";

import {
  type AppSettings,
  TemplatePrompt,
} from "@shared/lib/types/app-settings";

import { extractTag } from "@renderer-shared/lib";
import { type StihiRuRootStore } from "./stihi-ru-root-store";

export class ReactionPoemsStore {
  /** Текст произведения */
  textOfPoem = "";

  /**
   * Идея пользователя об прочитанном
   */
  myIdea = "";

  /**
   * Результат промпта - размышления
   */
  promptResultThought = "";

  /**
   * Результат промпта - основной вывод
   */
  promptResultOutput = "";

  /**
   * Настройки промптов
   */
  templatesPrompt: TemplatePrompt = {
    myMindAboutPoems: "",
    listOpenersPoemReview: [],
  };

  /**
   * идёт процесс создания отклика?
   */
  generatingReaction = false;

  /**
   * Получившийся промпт
   */
  generatedPrompt = "";

  constructor(private stihiRuRootStore: StihiRuRootStore) {
    makeObservable(this, {
      // observable
      generatingReaction: observable,
      myIdea: observable,
      textOfPoem: observable,
      promptResultThought: observable,
      promptResultOutput: observable,
      generatedPrompt: observable,
      // action
      generateReaction: action,
      setMyIdea: action,
      setTextOfPoem: action,
      onResponseReaction: action,
      setGeneratedPrompt: action,
      // computed
      enableGenerateReaction: computed,
    });
  }

  /**
   * Задать новое значение у "Текст произведения"
   * @param textOfPoem Новое значение у "Текст произведения"
   */
  setTextOfPoem = (textOfPoem: string) => {
    this.textOfPoem = textOfPoem;
  };

  /**
   * Задать новое значение у "Моя мысль"
   * @param myIdea Новое значение у "Моя мысль по всему прочитанному тексту"
   */
  setMyIdea = (myIdea: string) => {
    this.myIdea = myIdea;
  };

  /**
   * Можно ли генерировать отклик?
   */
  get enableGenerateReaction() {
    return !this.generatingReaction && this.textOfPoem.trim().length > 0;
  }

  /**
   * Обработчик настрек приложения
   * @param param0 Настройки приложения
   */
  onReceiveSetting = ({ templatesPrompts }: AppSettings) => {
    this.templatesPrompt = { ...templatesPrompts };
  };

  /**
   * Запуск промпта получить текст отклика
   */
  generateReaction = () => {
    this.generatingReaction = true;
    this.promptResultThought = "";
    this.promptResultOutput = "";
    this.generatedPrompt = "";

    window.electronAPI.requestReactionPoem({
      idPresetPrompt: Number.parseInt(
        this.stihiRuRootStore.selectedPropmtPreset.selectedEntityId,
        10,
      ),
      myIdea: this.myIdea.trim(),
      textOfPoem: this.textOfPoem.trim(),
    });
  };

  /**
   * Обработчик ответа ollama
   * @param param0 ответ ollama
   */
  onResponseReaction = (reaction: string) => {
    this.generatingReaction = false;
    if (reaction.includes("<thought>"))
      this.promptResultThought =
        extractTag({ tag: "thought", text: reaction }) ?? "";
    else this.promptResultThought = "";

    if (reaction.includes("<output>"))
      this.promptResultOutput = `#reaction\n${extractTag({ tag: "output", text: reaction })}`;
    else this.promptResultOutput = reaction;
  };

  setGeneratedPrompt = (prompt: string) => {
    this.generatedPrompt = prompt;
  };
}
