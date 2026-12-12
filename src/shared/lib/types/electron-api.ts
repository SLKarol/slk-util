import { type ModelResponse } from "ollama";

import { type HasPrevNextPage } from "@shared/lib/types/htmlPageInfo";
import {
  type MediaAlbum,
  type MediaSummaryPreview,
} from "@shared/lib/types/media";

import {
  type AppSettings,
  type AppSettingsWireGuardTunnel,
} from "./app-settings";
import { type Nullable } from "./common";
import { SendFileStatus } from "./sendFile";
import { type WriteSettingsProps } from "./settings.type";
import {
  type IGenerateReaction,
  type IReseiveReaction,
  type IStatusAutoReadStihi,
} from "./stihi.types";
import { type IPRange } from "./tunnel";
import {
  type OllamaResponse,
  type OllamaAskProps,
  type OllamaUpdateRecordLog,
} from "./ollama";
import { type SihiPoem } from "./stihiru.types";
import {
  type CreateDbRowPayload,
  type DbTableName,
  type DeleteDbRowPayload,
  type DeleteDbRowResponse,
  type RequestDbRowsPayload,
  type TableRowResponse,
  type TableRowsResponse,
  type UpdateDbRowPayload,
} from "./dataTable";

/**
 * API для взаимодействия с Electron
 */
export interface ElectronAPI {
  /**
   * Задать обработчик ошибки из главного процесса
   */
  onErrorMain: (callback: (error: unknown) => void) => () => void;

  /**
   * Задать обработчик выбора пункта меню
   * @param callback функция-обработчик принимает URL
   * @returns Функцию- отписку от события
   */
  onSelectMenu: (callback: (url: string) => void) => () => void;

  /**
   * GET-запрос текстовой информации. Как правило это HTML.
   * @param url адрес url
   */
  fetchText: (url: string) => string;

  /**
   * Задать обработчик получения текстовой информации.
   * @param callback функция-обработчик принимает текстовую информацию, см. ReceiveText
   * @returns Функцию- отписку от события
   */
  onReceiveText: (callback: (receiveText: ReceiveText) => void) => () => void;

  /**
   * Запрос настроек.
   */
  fetchSettings: () => void;
  /**
   * Задать обработчик получения настроек.
   * @param callback функция-обработчик. Принимает AppSettings
   * @returns Функция- отписка от события
   */
  onReceiveSetting: (callback: (settings: AppSettings) => void) => () => void;

  /**
   * Сохранить значение настройки
   */
  saveSetting: (settings: WriteSettingsProps) => void;

  /**
   * Задать обработчик получения списка забаненных авторов.
   * @param callback  функция-обработчик. Принимает массив строк
   * @returns Функция- отписка от события
   */
  onReceiveBanAuthors: (callback: (list: string[]) => void) => () => void;

  /**
   * Открыть произведение по ссылке на сайте stihi.ru в броузере
   * @param hrefPoem Ссылка на произведение, без указания сайта
   */
  stihiOpenPoem: (hrefPoem: string) => void;

  /**
   * Открыть все видимые произведение по ссылке на сайте stihi.ru в броузере
   * @param hrefsPoems Массив ссылок на произведения
   */
  stihiOpenAllPoems: (hrefsPoems: string[]) => void;

  /**
   * Добавить автора в список забаненных
   * @param author Логин автора
   */
  addBanAuthor: (author: string) => void;
  /**
   * Удалить автора из списка забаненных
   * @param author Логин автора
   */
  removeBanAuthor: (author: string) => void;

  /**
   * Открыть страницу автора по ссылке на сайте stihi.ru в броузере
   * @param authorId Id автора
   */
  stihiOpenAuthor: (authorId: string) => void;

  /**
   * Запрос отклика на произведение
   */
  requestReactionPoem: (payload: IGenerateReaction) => void;

  /**
   * Получение отклика на произведение
   */
  receiveReactionPoem: (
    callback: (data: IReseiveReaction) => void,
  ) => () => void;

  /**
   * Проверить имя программы браузера
   */
  checkBrowserProgramRun: (browserProgramName: string) => void;

  /**
   * Задать обработчик получения всплывашки об ошибке.
   * @param callback функция-обработчик принимает текстовую информацию, см. ReceiveText
   * @returns Функцию- отписку от события
   */
  onReceivePopErrorMessage: (callback: (message: string) => void) => () => void;

  /**
   * Задать обработчик получения всплывашки об ошибке.
   * @param callback функция-обработчик принимает текстовую информацию, см. ReceiveText
   * @returns Функцию- отписку от события
   */
  onReceivePopMessage: (callback: (message: string) => void) => () => void;

  /**
   * Задать обработчик получения результата операции над автором.
   * @param callback функция-обработчик принимает ReceiveOperationAuthort
   * @returns Функцию- отписку от события
   */
  onReceiveOperationAuthor: (
    callback: (data: ReceiveOperationAuthor) => void,
  ) => () => void;

  /**
   * Сохранить список забаненных авторов как список для Ublock Origin
   */
  saveBansAsUblock: () => void;

  /**
   * Начать авто-читку произведений. Стихи будут открываться в браузере.
   * @param stringDateTime Дата и время в виде строки, с которых начать авто-читку.
   */
  startStihiAutoRead: (stringDateTime: string) => void;

  /**
   * Запрос статуса авто-читки произведений.
   */
  requestStatusAutoReadStihi: () => void;

  /**
   * Получение статуса авто-читки произведений.
   */
  receiveStatusAutoReadStihi: (
    callback: (statusAutoReadStihi: IStatusAutoReadStihi) => void,
  ) => () => void;

  /**
   * Остановить авто-читку произведений.
   */
  stopStihiAutoRead: () => void;

  /**
   * Запрос списка стихов из стихи.ру
   * @param urlStihiRu Адрес раздела, где размещены стихи
   * @returns
   */
  requestPoems: (urlStihiRu: string) => void;

  /**
   * Получение списка стихов из стихи.ру.
   * @param callback Коллбэк, отвечающий за обработку полученной инфы
   */
  receivePoems: (callback: (poems: SihiPoem[]) => void) => () => void;

  /**
   * Получить строку статистики авто-читки от main процесса. Строка - возможно нужно будет как-то изменить этот тип.
   */
  onReceiveStihiAutoRead: (callback: (message: string) => void) => () => void;

  onReceiveStatisticBot: (
    callback: (message: ReceiveStatisticBotData) => void,
  ) => () => void;

  /**
   * Запуск настройки WireGuard.
   * Вызывается из клиента.
   */
  startTunnelSettings: (settings: StartTunnelSettingsPayload) => void;
  /**
   * Остановка настройки WireGuard.
   * Вызывается из главного процесса.
   */
  receiveStopTunnelSettins: (callback: () => void) => () => void;

  /**
   * Получить IP-адреса для домена
   */
  receiveDomainAddress: (
    callback: (record: ReceiveDomainAddressRecord) => void,
  ) => () => void;

  /**
   * Получить исключённые CIDR-диапазоны для IPv4 и IPv6
   */
  receiveCalculateCidrs: (
    callback: (record: ReceiveCalculateCidrs) => void,
  ) => () => void;

  /**
   * Получить строку лога работы расчёта CIDR
   */
  receiveCalculateCidrsLog: (
    callback: (record: ReceiveCalculateCidrsLog) => void,
  ) => () => void;

  /**
   * Сохранить настройки туннеля
   */
  saveTunnelSettings: (settings: StartTunnelSettingsPayload) => void;

  /**
   * Скачать медиа-ресурсы из темы ЯП
   * @param url адрес темы
   */
  fetchYaPlakalTopic: (url: string) => void;

  /**
   * Ответ о медиа-инфо о яп-топике
   */
  receiveYaPlakalTopic: (
    callback: (yapTopic: IreceiveYaPlakalTopic) => void,
  ) => () => void;

  /**
   * Ответ о медиа-ресурсе из яп-топика
   */
  receiveYaPlakalTopicMedia: (
    callback: (response: IreceiveYaPlakalTopicMedia) => void,
  ) => () => void;

  /**
   * Запустить выбор каталога для сохранения медиа-файлов, загружаемых через приложение.
   */
  changeSaveVideoDirectory: () => void;

  /**
   * Сохранить медиа-файл, загружаемый через приложение, в выбранный каталог.
   * @param payload Параметры для сохранения медиа-файла, включая полный путь к файлу и URL источника.
   */
  saveMediaFile: (payload: SaveMediaFilePayload) => void;

  /**
   * Отправить картинку через Telegram-бота.
   */
  telegramBotSendPicture: (payload: TelegramBotSendPicturePayload) => void;

  /**
   * Отправить группу мультимедиа-ссылок через Telegram-бота.
   */
  telegramBotSendGroup: (payload: TelegramBotSendGroupPayload) => void;

  /**
   * Отправить видео через Telegram-бота.
   */
  telegramBotSendVideo: (payload: TelegramBotSendVideoPayload) => void;

  /**
   * Изменить токен Telegram-бота.
   * @param newToken Новый токен
   */
  telegramBotChangeToken: (newToken: string) => void;

  /**
   * Работа по отправке группы мультимедиа-ссылок через Telegram-бота завершена
   */
  telegramBotSendGroupFinish: (callback: () => void) => () => void;

  /**
   * Открыть ссылку в браузере
   * @param url ссылка, которую нужно открыть
   */
  openUrlInBrowser: (url: string) => void;

  /**
   * Изменить расположение каталога кэша
   */
  changeCacheFolder: () => void;

  /**
   * Запрос занимаемого места в кэше на диске
   **/
  requestCacheFolderSize: () => void;

  /**
   * Получение занимаемого занимаемого места в кэше на диске
   **/
  onReceiveCacheFolderSize: (callback: (size: number) => void) => () => void;

  /**
   * Очистить каталог кэша
   */
  clearCacheFolder: () => void;

  /**
   * Запросить список моих субреддитов
   */
  redditReceiveMyReddits: () => void;

  /**
   * Получить список субреддитов
   */
  redditResponseMyReddits: (
    callback: (redditMySubscribe: RedditMySubscribe[]) => void,
  ) => () => void;

  /**
   * Запрос новых записей из реддита
   */
  redditReceiveNewRecords: (props: RedditReceiveNewRecordsPayload) => void;

  /**
   * Получить новые записи из реддита
   */
  redditResponseNewRecords: (
    callback: (
      redditResponseNewRecordsData: RedditResponseNewRecordsData,
    ) => void,
  ) => () => void;

  /**
   * Отправить коллекцию медиа из реддита
   */
  redditResponseCollection: (
    callback: (payload: SendRedditCollectionPayload) => void,
  ) => () => void;

  /**
   * Отправить превью медиа из реддита
   */
  redditResponsePreview: (
    callback: (payload: RedditResponsePreviewPayload) => void,
  ) => () => void;

  /**
   * Скачать файл из интернета
   */
  downloadFile: (props: DownloadFileProps) => void;

  /**
   * Скопировать текст в буфер обмена
   * @param textToClipboard текст для копирования
   */
  copyTextToClipBoard: (textToClipboard: string) => void;

  /** Запросить названия праздников  */
  receiveNamesOfHolidays: () => void;

  /** Получение названия праздников  */
  responseNamesOfHolidays: (
    callback: (holidays: string[]) => void,
  ) => () => void;

  /**
   * Отправка статуса отправляемого файла в tg
   */
  telegramBotSendFileStatus: (
    callback: (payload: { id: string; status: SendFileStatus }) => void,
  ) => () => void;

  /**
   * Обратиться к модели ollama с промптом
   * @param payload параметры запроса
   */
  fetchOllamaModelWithPrompt: (payload: OllamaAskProps) => void;

  /** Получение названия праздников  */
  responseOllamaModel: (callback: (data: OllamaResponse) => void) => () => void;

  /** Запросить у ollama список установленных моделей */
  listInstalledOllamaModels: () => void;

  /** Получение от ollama списка моделей */
  processOllamaModelListResponse: (
    callback: (data: ModelResponse[]) => void,
  ) => () => void;

  /**
   * Обновить список моделей ollama
   * @param modelNames список моделей ollama, которые нужно обновить
   */
  ollamaUpdateModels: (modelNames: string[]) => void;

  /**
   * Прогресс обновления модели ollama
   * @param callback коллбэк-функция, которая будет вызвана при получении прогресса обновления модели ollama
   */
  ollamaUpdateModelsProgress: (
    callback: (data: OllamaUpdateRecordLog) => void,
  ) => () => void;

  /**
   * Окончание обновления моделей ollama
   * @param callback коллбэк-функция, которая будет вызвана при завершении обновления моделей ollama
   */
  ollamaUpdateModelsComplete: (callback: () => void) => () => void;

  /**
   * Запросить количество забаненных авторов
   */
  requestBanAuthorsCount: () => void;

  /**
   * Получение количества забаненных авторов
   */
  receiveBanAuthorsCount: (callback: (count: number) => void) => () => void;

  /**
   * Запрос строк из таблицы
   * @param tableName - имя таблицы
   */
  requestDbRows: <K extends DbTableName>(
    payload: RequestDbRowsPayload<K>,
  ) => void;

  /**
   * Получение строк из таблицы
   * @param callback - функция-обработчик, которая будет вызвана при получении строк из таблицы
   */
  receiveDbRows: (callback: (payload: TableRowsResponse) => void) => () => void;

  /**
   * Создание строки в таблице
   * @returns
   */
  createDbRow: <K extends DbTableName>(payload: CreateDbRowPayload<K>) => void;

  /**
   * Ответ на создание строки в таблице
   * @param callback Функция-обработчик, которая будет вызвана при получении ответа на создание строки таблицы
   */
  receiveCreateDbRow: (
    callback: (payload: TableRowResponse) => void,
  ) => () => void;

  /**
   * Запрос обновления строки из БД
   * @param payload Данные для обновления
   */
  updateDbRow: <K extends DbTableName>(payload: UpdateDbRowPayload<K>) => void;

  /**
   * Ответ на обновление строки в таблице
   * @param callback Функция-обработчик, которая будет вызвана при получении ответа на создание строки таблицы
   */
  receiveUpdateDbRow: (
    callback: (payload: TableRowResponse) => void,
  ) => () => void;

  /**
   * Запрос удаления строки из БД
   * @param payload Данные для удаления
   */
  deleteDbRow: <K extends DbTableName>(payload: DeleteDbRowPayload<K>) => void;

  /**
   * Ответ на удаление строки из таблицы
   * @param callback Функция-обработчик, которая будет вызвана при получении ответа на удаление строки таблицы
   */
  receiveDeleteDbRow: <K extends DbTableName>(
    callback: (payload: DeleteDbRowResponse<K>) => void,
  ) => () => void;

  /**
   * Запрос на получение промптов с праздником
   */
  getPromptsHolyday: () => void;

  /**
   * Запрос на получение промпта о стихах
   */
  getPromptsPoems: () => void;
}

/**
 * Получение текстовой информации
 */
export interface ReceiveText {
  /**
   * Параметр запроса. Как правило это URL.
   */
  requestParam: unknown;
  /**
   * Текстовая информация. Как правило это HTML.
   **/
  textContent: string;
}

/**
 * Результат операции над автором: добавление в бан или удаление из бана
 */
export interface ReceiveOperationAuthor {
  /**
   * true - автор добавлен в бан, false - автор удалён из бана
   */
  add: boolean;
  /**
   * Логин автора
   */
  author: string;
}

/**
 * Интерфейс, описывающий данные статистики бота, получаемые в процессе рендера.
 *
 * Объекты, соответствующие этому интерфейсу, используются для передачи
 * информации о событиях бота, включая временну́ю метку и текст сообщения.
 */
export interface ReceiveStatisticBotData {
  /**
   * Дата и время события в формате ISO строки.
   *
   * Представляет момент времени, когда было зафиксировано событие.
   * Пример: `"2023-11-20T14:30:45.123Z"`.
   */
  date: string;

  /**
   * Текстовое сообщение, содержащее информацию о событии или действии бота.
   *
   * Может включать сведения о типе операции, результате, ошибках и т.д.
   */
  message: string;
}

/**
 * Интерфейс, описывающий структуру данных, передаваемых при событии получения IP-адреса для домена.
 *
 * Используется в IPC-коммуникации между Electron-приложением и фронтендом для сопоставления доменного имени
 * с соответствующим диапазоном IP-адресов (например, IPv4 или IPv6).
 */
export interface ReceiveDomainAddressRecord {
  /**
   * Доменное имя, для которого был получен IP-адрес.
   *
   * @example 'example.com'
   */
  domain: string;

  /**
   * Диапазоны IP-адресов, разделённые по версиям протокола.
   */
  address: IPRange;
}

/**
 * Интерфейс данных, передаваемых при получении списка исключённых CIDR-диапазонов.
 *
 * Используется для передачи результата вычисления сетевых исключений для IPv4 и IPv6.
 */
export interface ReceiveCalculateCidrs {
  /**
   * Список IPv4 CIDR-диапазонов, которые должны быть исключены из маршрутов.
   * Пример: ['0.0.0.0/0', '185.32.248.0/22']
   */
  ipv4Excluded: string[];

  /**
   * Список IPv6 CIDR-диапазонов, которые должны быть исключены из маршрутов.
   * Пример: ['::/0', '2a00:bdc0:c000::/35']
   */
  ipv6Excluded: string[];
}

/**
 * Тип настроек WireGuard без поля `allowedIPs`.
 * Используется, когда нужно передать конфигурацию туннеля без списка разрешённых IP.
 */
export type AppSettingsWireGuardTunnelWithoutAllowedIPs = Omit<
  AppSettingsWireGuardTunnel,
  "allowedIPs"
>;

/**
 * Параметры для начала настройки туннеля WireGuard.
 * Наследует все поля конфигурации туннеля без `allowedIPs` и добавляет флаг
 * управления исключением доменов из VPN.
 */
export interface StartTunnelSettingsPayload extends Omit<
  AppSettingsWireGuardTunnel,
  "allowedIPs"
> {
  /** Флаг включения исключения доменов из VPN */
  methodExcludeDomainsFromVpn: boolean;
}

/**
 * Запись лога работы расчёта CIDR-диапазонов.
 */
export interface ReceiveCalculateCidrsLog {
  /** Метка времени события в миллисекундах */
  dateTime: number;
  /** Текст лога расчёта CIDR */
  log: string;
}

/**
 * Ответ от main-процесса с информацией о медиа из темы YaPlakal.
 */
export interface IreceiveYaPlakalTopic {
  /** Список найденных медиа-превью */
  mediaInfo: Partial<MediaSummaryPreview>[];
  /** Страницы темы: информация о наличии предыдущей/следующей страницы */
  pages: HasPrevNextPage;
}

export interface IreceiveYaPlakalTopicMedia {
  /** ID медиа-ресурса */
  id: string;
  /** Локальный путь к скачанному файлу */
  filePath: string;
  /** Локальный путь к превью */
  previewFilePath: string | null;
  /**
   * Декодированные данные файла
   */
  fileDecode: string | null;
  /**
   * Декодированные данные превью
   */
  previewDecode: string | null;
}

/**
 * Параметры сохранения медиа-файла
 */
export interface SaveMediaFilePayload {
  /**
   * URL-адрес медиа-ресурса
   */
  url: string;
}

export interface TelegramBotSendPicturePayload {
  /**
   * Id отправляемого файла
   */
  id: string;
  /** Подпись к картинке */
  title?: Nullable<string>;
  /** URL картинки */
  url: string;
}

export interface TelegramBotSendVideoPayload extends TelegramBotSendPicturePayload {
  /**
   * URL превью
   */
  urlPreview?: string;
  /**
   * Отправлять как файл
   */
  sendAsFile?: boolean;
}

export interface RedditMySubscribe {
  /**
   * ID канала
   */
  id: string;
  /**
   * Наличие NSFW-контента
   */
  over18: boolean;
  /**
   * Название канала
   */
  title: string;
}

/**
 * Интерфейс полезной нагрузки для получения новых записей из Reddit.
 * Используется при запросе новых медиаконтентов в конкретном канале после определённого идентификатора.
 */
export interface RedditReceiveNewRecordsPayload {
  /**
   * Идентификатор последней полученной записи (параметр `after` из API Reddit).
   * `null` означает, что запрашиваются первые записи (без ограничения по `after`).
   */
  after: string | null;

  /**
   * Название канала (сабреддита), из которого требуется получить новые записи.
   */
  channel: string;
}

/**
 * Интерфейс ответа с новыми записями из Reddit.
 * Содержит список превью медиаконтента, а также параметры для пагинации.
 */
export interface RedditResponseNewRecordsData {
  /**
   * Массив превью медиаконтента.
   */
  records: MediaSummaryPreview[];

  /**
   * Идентификатор последней записи в ответе для продолжения выборки (`after` параметр).
   * `null`, если записей нет или достигнут конец выборки.
   */
  after: string | null;

  /**
   * Название канала (сабреддита), из которого получены записи.
   */
  channel: string;
}

/**
 * Интерфейс полезной нагрузки для отправки коллекции (альбома) медиаконтента из Reddit.
 */
export interface SendRedditCollectionPayload {
  /**
   * Уникальный идентификатор коллекции (например, ID поста или сессии).
   */
  id: string;

  /**
   * Объект, представляющий коллекцию медиа-альбома.
   */
  collection: MediaAlbum;
}

/**
 * Интерфейс полезной нагрузки для отправки превью одного медиа-элемента из Reddit.
 */
export interface RedditResponsePreviewPayload {
  /**
   * Уникальный идентификатор медиа-элемента.
   */
  id: string;

  /**
   * Превью-контент медиа-элемента, включая декодированный URL и метаданные.
   */
  preview: RedditMediaPreviewContent;
}

/**
 * Интерфейс, описывающий содержимое превью медиа-элемента Reddit.
 * Содержит информацию для отображения и загрузки превью.
 */
export interface RedditMediaPreviewContent {
  /**
   * Декодированная строка URL (обычно base64 или URL-кодированный путь).
   */
  decoded: string;

  /**
   * Прямой источник (URL) изображения превью.
   */
  src: string;

  /**
   * Высота изображения в пикселях.
   */
  height: number;

  /**
   * Ширина изображения в пикселях.
   */
  width: number;
}

export interface DownloadFileProps {
  /** URL-адрес файла */
  url: string;
  /** Имя файла (без расширения) */
  name: string;
}

/**
 * Интерфейс для данных отправляемых в группу через Telegram бота.
 */
export interface TelegramBotSendGroupPayload {
  /**
   * Массив изображений для отправки.
   */
  pictures: TelegramBotSendPicturePayload[];

  /**
   * Название праздника.
   * Если null, то название праздника не будет отправлено.
   */
  holidayName: string | null;

  /**
   * Флаг указывающий на необходимость использования ИИ для описания праздника.
   */
  shouldWriteAboutHolidayWithAI: boolean;

  /**
   * Выбранный промпт из БД
   */
  promptId: number | null;
}
