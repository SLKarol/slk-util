/**
 * Определение каналов IPC
 * @description Когда я начинал писать утилиты, я не думал, что разрастётся.
 * По-хорошему да, эти кнстанты неплохо было бы как-то оформить в некую структуру
 */
export const CHANNELS = {
  /**
   * Переход на страницу
   */
  NAVIGATE: "NAVIGATE",

  /**
   * Запрос текста (Это может быть веб-страница)
   **/
  REQUEST_TEXT: "REQUEST_TEXT",
  /**
   * Получение текста
   **/
  RECEIVE_TEXT: "RECEIVE_TEXT",

  /**
   * Ошибка главного процесса
   */
  ERROR_MAIN: "ERROR_MAIN",

  /**
   * Запрос на получение настроек
   */
  GET_SETTINGS: "GET_SETTINGS",
  /**
   * Получение настроек
   */
  RECEIVE_SETTINGS: "RECEIVE_SETTINGS",

  /**
   * Получение забаненных авторов
   */
  RECEIVE_BAN_AUTHORS: "RECEIVE_BAN_AUTHORS",
  /**
   * Запрос количества забаненных авторов
   **/
  REQUEST_BAN_AUTHORS_COUNT: "REQUEST_BAN_AUTHORS_COUNT",
  /**
   * Получение количества забаненных авторов
   **/
  RECEIVE_BAN_AUTHORS_COUNT: "RECEIVE_BAN_AUTHORS_COUNT",

  /**
   * Открыть в броузере стих
   */
  STIHI_OPEN_POEM: "STIHI_OPEN_POEM",

  /**
   * Открыть в броузере все найденные стихи
   */
  STIHI_OPEN_ALL_POEMS: "STIHI_OPEN_ALL_POEMS",

  /**
   * Добавить автора в список забаненных
   */
  ADD_BAN_AUTHOR: "ADD_BAN_AUTHOR",
  /**
   * Удалить автора из списка забаненных
   */
  REMOVE_BAN_AUTHOR: "REMOVE_BAN_AUTHOR",

  /**
   * Открыть страницу автора в броузере
   */
  STIHI_OPEN_AUTHOR: "STIHI_OPEN_AUTHOR",

  /** Запрос стихов
   **/
  REQUEST_POEMS: "REQUEST_POEMS",
  /** Получение стихов
   **/
  RECEIVE_POEMS: "RECEIVE_POEMS",

  /** Запрос отклика на произведение **/
  REQUEST_REACTION_POEM: "REQUEST_REACTION_POEM",

  /** Получение отклика на произведение **/
  RECEIVE_REACTION_POEM: "RECEIVE_REACTION_POEM",

  /**
   * Проверка, что запущен указанный броузер
   */
  CHECK_BROWSER_PROGRAM_RUN: "CHECK_BROWSER_PROGRAM_RUN",

  /**
   * Отправка сообщения об ошибке в виде pop-up
   */
  SEND_POP_UP_ERROR: "SEND_POP_UP_ERROR",
  /**
   * Отправка сообщения в виде pop-up
   */
  SEND_POP_UP_MESSAGE: "SEND_POP_UP_MESSAGE",

  /**
   * Получение информации о результате операции об авторе
   */
  RECEIVE_ON_OPERATION_AUTHOR: "RECEIVE_ON_OPERATION_AUTHOR",

  /**
   * Сохранить забаненных как фильтр для UBlock
   */
  SAVE_BANS_AS_UBLOCK: "SAVE_BANS_AS_UBLOCK",

  /**
   * Сохранить настройку
   */
  SAVE_SETTING: "SAVE_SETTING",

  /**
   * Запуск автоматического чтения произведений.
   */
  START_STIHI_AUTO_READ: "START_STIHI_AUTO_READ",

  /**
   * Запрос статуса автоматического чтения произведений.
   **/
  REQUEST_STATUS_AUTO_READ_STIHI: "REQUEST_STATUS_AUTO_READ_STIHI",
  /**
   * Получение статуса автоматического чтения произведений.
   **/
  RECEIVE_STATUS_AUTO_READ_STIHI: "RECEIVE_STATUS_AUTO_READ_STIHI",

  /**
   * Остановить автоматическое чтение произведений.
   */
  STOP_STIHI_AUTO_READ: "STOP_STIHI_AUTO_READ",

  /**
   * Получение отчёта о результатах автоматического чтения произведения.
   * Думаю, это будет одна строка. А стор на все приложение.
   */
  RECEIVE_REPORT_AUTO_READ_POEM: "RECEIVE_REPORT_AUTO_READ_POEM",

  /**
   * Получение статистики бота
   */
  RECEIVE_STATISTIC_BOT: "RECEIVE_STATISTIC_BOT",

  /**
   * Запуск настроек туннеля
   */
  START_TUNNEL_SETTINGS: "START_TUNNEL_SETTINGS",
  /**
   * Ответ об остановке настроек туннеля
   */
  RECEIVE_STOP_TUNNEL_SETTINS: "RECEIVE_STOP_TUNNEL_SETTINS",
  /**
   * Получение адресов домена
   */
  RECEIVE_DOMAIN_ADDRESS: "RECEIVE_DOMAIN_ADDRESS",
  /**
   * Получение исключённых CIDR-диапазоны для IPv4 и IPv6
   */
  RECEIVE_CALCULATE_CIDRS: "RECEIVE_CALCULATE_CIDRS",

  /**
   * Получение логов расчёта CIDR-диапазонов
   */
  RECEIVE_CALCULATE_CIDRS_LOG: "RECEIVE_CALCULATE_CIDRS_LOG",

  /**
   * Сохранение настроек туннеля
   */
  SAVE_TUNNEL_SETTINGS: "SAVE_TUNNEL_SETTINGS",

  /**
   * Получение медиа-инфо о яп
   */
  FETCH_YA_PLAKAL_TOPIC: "FETCH_YA_PLAKAL_TOPIC",

  /**
   * Получение медиа-инфо от яп
   * (В старой версии это было YAPLAKAL_RESPONSE_TOPIC, но я решил переименовать для большей ясности)
   */
  RECEIVE_YA_PLAKAL_TOPIC: "RECEIVE_YA_PLAKAL_TOPIC",

  /**
   * Получение медиа-файлов от яп
   */
  RECEIVE_YA_PLAKAL_TOPIC_MEDIA: "RECEIVE_YA_PLAKAL_TOPIC_MEDIA",

  /**
   * Изменить каталог для сохранения медиа-файлов, загружаемых через приложение.
   */
  CHANGE_SAVE_VIDEO_DIRECTORY: "CHANGE_SAVE_VIDEO_DIRECTORY",

  /**
   * Сохранение медиа-файла
   */
  SAVE_MEDIA_FILE: "SAVE_MEDIA_FILE",

  /**
   * Отправить картинку через Telegram-бота
   */
  TELEGRAM_BOT_SEND_PICTURE: "TELEGRAM_BOT_SEND_PICTURE",

  /**
   * Отправить видео через Telegram-бота
   */
  TELEGRAM_BOT_SEND_VIDEO: "TELEGRAM_BOT_SEND_VIDEO",

  /**
   * Отправить группу медиа через Telegram-бота
   */
  TELEGRAM_BOT_SEND_GROUP: "TELEGRAM_BOT_SEND_GROUP",

  /**
   * Изменить токен Telegram-бота
   */
  TELEGRAM_BOT_CHANGE_TOKEN: "TELEGRAM_BOT_CHANGE_TOKEN",

  /**
   * Отправка группы медиа через Telegram-бота завершена
   */
  TELEGRAM_BOT_SEND_GROUP_FINISH: "TELEGRAM_BOT_SEND_GROUP_FINISH",

  /**
   * Открыть URL в браузере
   */
  OPEN_URL_IN_BROWSER: "OPEN_URL_IN_BROWSER",

  /**
   * Изменить расположение каталога кэша
   */
  CHANGE_CACHE_FOLDER: "CHANGE_CACHE_FOLDER",

  /**
   * Запрос занимаемого места в кэше на диске
   **/
  REQUEST_CACHE_FOLDER_SIZE: "REQUEST_CACHE_FOLDER_SIZE",

  /**
   * Получение занимаемого занимаемого места в кэше на диске
   **/
  RECEIVE_CACHE_FOLDER_SIZE: "RECEIVE_CACHE_FOLDER_SIZE",

  /**
   * Очистить каталог кэша
   */
  CLEAR_CACHE_FOLDER: "CLEAR_CACHE_FOLDER",

  /**
   * Запросить список моих субреддитов
   */
  REDDIT_RECEIVE_MY_REDDITS: "REDDIT_RECEIVE_MY_REDDITS",

  /**
   * Получить список субреддитов
   */
  REDDIT_RESPONSE_MY_REDDITS: "REDDIT_RESPONSE_MY_REDDITS",

  /**
   * Запросить новые записи из реддит
   */
  REDDIT_RECEIVE_NEW_RECORDS: "REDDIT_RECEIVE_NEW_RECORDS",

  /**
   * Получить новые записи из реддит
   */
  REDDIT_RESPONSE_NEW_RECORDS: "REDDIT_RESPONSE_NEW_RECORDS",

  REDDIT_RESPONSE_COLLECTION: "REDDIT_RESPONSE_COLLECTION",

  REDDIT_RESPONSE_PREVIEW: "REDDIT_RESPONSE_PREVIEW",

  /** Скачать файл из интернет */
  DOWNLOAD_FILE: "DOWNLOAD_FILE",

  /**
   * Запрос названий праздников
   **/
  RECEIVE_NAMES_OF_HOLIDAYS: "RECEIVE_NAMES_OF_HOLIDAYS",

  /**
   * Получение названий праздников
   **/
  RESPONSE_NAMES_OF_HOLIDAYS: "RESPONSE_NAMES_OF_HOLIDAYS",

  /** Запись текста в буфер обмена */
  WRITE_TEXT_TO_CLIPBOARD: "WRITE_TEXT_TO_CLIPBOARD",

  /**
   * Отправка текущего статуса по работе с телеграмм
   */
  TELEGRAM_BOT_SEND_FILE_STATUS: "TELEGRAM_BOT_SEND_FILE_STATUS",

  /**
   * Спросить модель ollama
   */
  OLLAMA_ASK_MODEL: "OLLAMA_ASK_MODEL",

  /**
   * Ответ Ollama
   */
  OLLAMA_RESPONSE: "OLLAMA_RESPONSE",

  /** Список моделей ollama */
  OLLAMA_RECEIVE_MODELS: "OLLAMA_RECEIVE_MODELS",

  /** Ответ списка моделей ollama */
  OLLAMA_RESPONSE_MODELS: "OLLAMA_RESPONSE_MODELS",

  /** Запрос на загрузку/обновление модели ollama */
  OLLAMA_PULL_MODEL: "OLLAMA_PULL_MODEL",

  /** Прогресс загрузки модели ollama */
  OLLAMA_PULL_MODEL_PROGRESS: "OLLAMA_PULL_MODEL_PROGRESS",

  /** Загрузка модели ollama завершена */
  OLLAMA_PULL_MODEL_COMPLETE: "OLLAMA_PULL_COMPLETE",

  /** Ошибка загрузки модели ollama */
  OLLAMA_PULL_MODEL_ERROR: "OLLAMA_PULL_ERROR",

  /** Запрос на обновление списка моделей */
  OLLAMA_UPDATE_MODELS: "OLLAMA_UPDATE_MODELS",

  /** Прогресс обновления моделей */
  OLLAMA_UPDATE_MODELS_PROGRESS: "OLLAMA_UPDATE_MODELS_PROGRESS",

  /** Обновление моделей завершено */
  OLLAMA_UPDATE_MODELS_COMPLETE: "OLLAMA_UPDATE_MODELS_COMPLETE",

  /**
   * Запрос на создание записи в БД
   */
  CREATE_DB_ROW: "CREATE_DB_ROW",
  /**
   * Ответ создания записи в БД
   */
  RECEIVE_CREATE_DB_ROW: "RECEIVE_CREATE_DB_ROW",

  /**
   * Запрос записей из БД
   */
  REQUEST_DB_ROWS: "REQUEST_DB_ROWS",
  /**
   * Получение записей из БД
   */
  RECEIVE_DB_ROWS: "RECEIVE_DB_ROWS",

  /**
   * Запрос на обновление записи в БД
   */
  UPDATE_DB_ROW: "UPDATE_DB_ROW",
  /**
   * Ответ обновления записи в БД
   */
  RECEIVE_UPDATE_DB_ROW: "RECEIVE_UPDATE_DB_ROW",

  /**
   * Запрос на удаление записи из БД
   */
  DELETE_DB_ROW: "DELETE_DB_ROW",
  /**
   * Ответ удаления записи в БД
   */
  RECEIVE_DELETE_DB_ROW: "RECEIVE_DELETE_DB_ROW",

  /**
   * Запрос на получение промпта с праздником
   */
  GET_PROMPTS_HOLYDAY: "GET_PROMPTS_HOLYDAY",

  /**
   * Запрос на получение промпта о стихах
   */
  GET_PROMPTS_POEMS: "GET_PROMPTS_POEMS",
};
