# slk-utils-electron

**Версия:** 1.2.2  
**Автор:** Stanislav Karol  
**Лицензия:** MIT

---

## 📖 Описание

`slk-utils-electron` — это многофункциональное Electron-приложение, объединяющее несколько полезных утилит в едином интерфейсе. Приложение разработано с использованием **Feature-Sliced Design (FSD)** архитектуры и предоставляет доступ к различным сервисам и инструментам для повседневной работы.

### 🎯 Основные возможности

- **Работа со стихами** — удобный интерфейс для поиска, чтения и сохранения стихотворений
- **Reddit-интеграция** — просмотр постов, комментариев и обсуждений с Reddit
- **WireGuard туннели** — настройка и управление VPN-соединениями через WireGuard
- **Яндекс-сервисы** — интеграция с Яндекс.Погодой и другими сервисами Яндекса
- **AI-инструменты** — работа с локальными LLM-моделями через Ollama

---

## 🛠️ Стек технологий

### Frontend
- **React 19.3.1** — UI-фреймворк
- **TypeScript 4.8.4** — статическая типизация
- **Mantine 9.8.2** — компонентная библиотека
- **MobX 7.1.8** — управление состоянием

### Backend & Tools
- **Electron 45.5.0** — десктопный фреймворк
- **Vite 8.4.0** — инструмент сборки
- **better-sqlite3 13.2.0** — встроенная база данных
- **React Router 7.18.7** — клиентская маршрутизация

### API Clients
- **snoowrap** — клиент для работы с Reddit API
- **ollama** — интеграция с локальными LLM-моделями
- **cidr-tools** — работа с IP-адресами и CIDR-сетями

---

## 📦 Установка

### Требования
- [Node.js](https://nodejs.org/) 18.x или выше
- [npm](https://www.npmjs.com/) или [yarn](https://yarnpkg.com/)

### Клонирование репозитория

```bash
git clone <URL_РЕПОЗИТОРИЯ>
cd slk-utils-electron
```

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run start
```

---

## 🚀 Доступные команды

| Команда | Описание |
|---------|----------|
| `npm run start` | Запуск приложения в режиме разработки |
| `npm run db:init` | Инициализация базы данных |
| `npm run db:migrate` | Выполнение миграций БД |
| `npm run package` | Сборка приложения для Linux/Windows/macOS |
| `npm run make` | Создание установщика (Windows) |
| `npm run publish` | Публикация на GitHub Releases |
| `npm run lint` | Проверка кода через ESLint |

---

## 🏗️ Архитектура проекта

Проект следует **Feature-Sliced Design (FSD)** архитектуре, что обеспечивает чёткую структуру и масштабируемость.

### Слои проекта

```
┌─────────────────────────────────────────────────────────┐
│                    src/app.tsx                           │
│                    (Основной файл приложения)             │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│  pages/  — Страницы (Home, RedditPage, Settings и др.)  │
│  widgets/ — Переиспользуемые UI-компоненты               │
│  features/ — Фичи, специфичные для страниц               │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│  entities/ — Доменные сущности и репозитории            │
│  shared/   — Общий код (типы, утилиты, БД)              │
└─────────────────────────────────────────────────────────┘
```

### Сегменты внутри слайсов

| Сегмент | Назначение |
|---------|------------|
| `ui/`   | React UI-компоненты (презентационный слой) |
| `model/` | MobX сторы, модели данных (логика) |
| `lib/`  | Утилиты и хелперы |
| `config/` | Конфигурация (меню, маршруты) |
| `providers/` | React Context + MobX провайдеры |

### Правила импортов

Импорты выполняются только **вниз по слоям** через алиасы:

```typescript
// ✅ Корректно
import { something } from '@shared/lib/helpers';
import { featureModel } from '@renderer-features/feature-name/model';
import { widget } from '@widgets/widget-name';

// ❌ Нарушение правила
import { something } from '../pages/some-page'; 
```

### Доступные алиасы

| Алиас | Путь |
|-------|------|
| `@main/*` | `./src/main/*` |
| `@preload/*` | `./src/preload/*` |
| `@shared/*` | `./src/shared/*` |
| `@pages/*` | `./src/ui/pages/*` |
| `@renderer-features/*` | `./src/ui/features/*` |
| `@renderer-shared/*` | `./src/ui/shared/*` |
| `@renderer/*` | `./src/ui/*` |
| `@widgets/*` | `./src/ui/widgets/*` |

---

## 📂 Структура проекта

```
slk-utils-electron/
├── src/
│   ├── app.tsx                 # Точка входа приложения
│   ├── preload/               # Preload-скрипт (IPC)
│   ├── main/                  # Main процесс Electron
│   │   └── entities/         # Доменные сущности
│   ├── shared/                # Общий код
│   │   ├── types/            # Типы данных
│   │   ├── lib/              # Утилиты
│   │   └── db/               # База данных
│   └── ui/                    # Renderer процесс
│       ├── pages/            # Страницы приложения
│       ├── widgets/          # Виджеты
│       ├── features/         # Фичи
│       ├── entities/        # Сущности UI
│       └── shared/          # Общий код для UI
├── scripts/                   # Скрипты сборки и миграции
├── node_modules/              # Зависимости
├── package.json               # Зависимости и скрипты
├── tsconfig.json              # Настройки TypeScript
└── vite.*.config.ts           # Конфигурация Vite
```

---

## 🎨 Основные страницы

| Страница | Описание |
|----------|----------|
| **Home** | Главная страница с навигацией |
| **StihiRu** | Поиск и чтение стихотворений |
| **RedditPage** | Просмотр Reddit-постов и комментариев |
| **WireguardTunnel** | Управление WireGuard-туннелями |
| **YaPage** | Интеграция с Яндекс-сервисами |
| **Ollama** | Работа с локальными AI-моделями |
| **Settings** | Настройки приложения |

---

## 🔒 Безопасность

- **Context Isolation** — изоляция контекста в Electron
- **CSP (Content Security Policy)** — защита от XSS-атак
- **Secure IPC** — безопасная коммуникация между процессами через `@shared/ipc`

---

## 📝 Лицензия

Этот проект распространяется под лицензией [MIT](LICENSE).

```
MIT License

Copyright (c) 2024 Stanislav Karol

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🤝 Вклад в проект

1. Fork этого репозитория
2. Создайте новую ветку (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в ветку (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

---

## 📧 Контакты

**Автор:** Stanislav Karol  
**Email:** slsinitsin@gmail.com

---

## 🙏 Благодарности

- [Electron](https://www.electronjs.org/) — фреймворк для создания десктопных приложений
- [React](https://react.dev/) — библиотека для создания пользовательских интерфейсов
- [Mantine](https://mantine.dev/) — компонентная библиотека
- [MobX](https://mobx.js.org/) — библиотека для управления состоянием

---

*Документ сгенерирован автоматически. Последнее обновление: 2024*
