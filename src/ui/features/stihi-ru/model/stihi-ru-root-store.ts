import { action, makeObservable } from "mobx";

import { PromptPresetsStore } from "@renderer-features/model/prompt-presets";
import { SelectedEntityIdStore } from "@renderer-features/model/selected-entity-id";
import { StihiRuCalendarStore } from "./calendar";
import { HistorySelectedPartsStore } from "./history-selected-parts";
import { StihiRuListChapersStore } from "./list-chapters";
import { ReactionPoemsStore } from "./reaction-poems";
import { StihiRuBanAuthorsStore } from "./stihi-ru-ban-authors";
import { StihiRuPoemsStore } from "./stihi-ru-poems";
import { StihiRuTabsStore } from "./stihi-ru-tabs";
import { StihiRuUiStore } from "./stihi-ru-ui";

/**
 * Корневое хранилище приложения для управления состоянием работы со "Стихи.ру".
 *
 * Класс `StihiRuRootStore` служит центральным контейнером для всех подхранилищ,
 * связанных с функциональностью календаря и списков глав стихов.
 * Обеспечивает иерархическую структуру состояния и передаёт ссылку на себя
 * при создании дочерних хранилищ, позволяя им взаимодействовать друг с другом.
 */
export class StihiRuRootStore {
  /**
   * Экземпляр хранилища календаря.
   *
   * Управляет состоянием, связанным с выбором даты пользователем.
   *
   * @see StihiRuCalendarStore
   */
  calendarStore: StihiRuCalendarStore;

  /**
   * Экземпляр хранилища списков глав (групп стихов).
   *
   * Отвечает за загрузку и хранение списка групп стихов, доступных по выбранной дате.
   *
   * @see StihiRuListChapersStore
   */

  listChaptersStore: StihiRuListChapersStore;

  /**
   * Экземпляр хранилища стихов.
   */
  stihiRuPoemsStore: StihiRuPoemsStore;

  /**
   * Экземпляр хранилища истории выбранных разделов.
   */
  historySelectedPartsStore: HistorySelectedPartsStore;

  /**
   * Экземпляр хранилища вкладок.
   */
  stihiRuTabsStore: StihiRuTabsStore;

  /**
   * Экземпляр хранилища запрещённых авторов.
   */
  stihiRuBanAuthorsStore: StihiRuBanAuthorsStore;

  /**
   * Экземпляр хранилища пользовательского интерфейса.
   */
  stihiRuUiStore: StihiRuUiStore;

  /**
   * Экземпляр хранилища реакций на произведение
   */
  reactionPoems: ReactionPoemsStore;

  /**
   * Шаблоны промптов
   */
  promptPresets: PromptPresetsStore;

  /**
   * Выбранный шаблон промпта
   */
  selectedPropmtPreset: SelectedEntityIdStore;

  /**
   * Создаёт экземпляр корневого хранилища.
   */
  constructor() {
    makeObservable(this, {
      banAllVisibleAuthors: action,
    });

    this.calendarStore = new StihiRuCalendarStore(this);
    this.listChaptersStore = new StihiRuListChapersStore(this);
    this.stihiRuPoemsStore = new StihiRuPoemsStore(this);
    this.historySelectedPartsStore = new HistorySelectedPartsStore(this);
    this.stihiRuTabsStore = new StihiRuTabsStore(this);
    this.stihiRuBanAuthorsStore = new StihiRuBanAuthorsStore(this);
    this.stihiRuUiStore = new StihiRuUiStore();
    this.reactionPoems = new ReactionPoemsStore(this);
    this.promptPresets = new PromptPresetsStore();
    this.selectedPropmtPreset = new SelectedEntityIdStore();
  }

  /**
   * Метод для добавления всех авторов в бан
   */
  banAllVisibleAuthors = () => {
    const { poems } = this.stihiRuPoemsStore;
    const { addAuthor, bannedAuthors } = this.stihiRuBanAuthorsStore;
    poems.forEach(({ authorId }) => {
      if (!bannedAuthors.has(authorId)) {
        addAuthor(authorId);
      }
    });
  };
}
