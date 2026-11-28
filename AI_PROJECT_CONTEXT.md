# AI Project Context: slk-utils-electron

## Краткое описание проекта

**slk-utils-electron** — Electron-приложение (версия 1.2.2) для работы с контентом, разработанное Stanislav Karol. Приложение объединяет несколько функциональных модулей: работа со стихами, интеграция с Reddit, Telegram-бот, WireGuard туннели и другие утилиты.

## Стек технологий

- **Runtime:** Electron 45.5.0
- **UI Framework:** React 19.3.1 + TypeScript 4.8.4
- **State Management:** MobX 7.1.8
- **Build Tool:** Vite 8.4.0
- **UI Library:** Mantine 9.8.2
- **Database:** better-sqlite3 13.2.0
- **API Clients:** snoowrap (Reddit), telegraf (Telegram), ollama (AI)
- **Routing:** React Router 7.18.7

## FSD Архитектура

### Слои проекта

| Слой | Путь | Назначение |
|------|------|------------|
| `app` | `src/app.tsx` | Основной файл приложения |
| `pages` | `src/ui/pages/*` | Страницы приложения (Home, Ollama, RedditPage, Settings, StihiRu, WireguardTunnel, YaPage) |
| `widgets` | `src/ui/widgets/*` | Переиспользуемые виджеты (holidays, ollama, reddit, settings, stihi-ru, wire-guard-tunnel, ya-plakal) |
| `features` | `src/ui/features/*` | Фичи/модули, специфичные для страниц или функциональности |
| `entities` | `src/main/entities/*` | Доменные сущности и репозитории |
| `shared` | `src/shared/*` | Общий код между процессами (IPC, типы, утилиты) |

### Сегменты внутри слайсов

- **ui** — React UI компоненты
- **model** — MobX стори, модели данных
- **lib** — Утилиты и хелперы
- **config** — Конфигурация (меню, маршруты)
- **providers** — React Context + MobX провайдеры

### Правило импортов

Импорты выполняются только **вниз по слоям** через алиасы:

```typescript
// ✅ Корректно
import { something } from '@shared/lib/helpers';
import { featureModel } from '@renderer-features/feature-name/model';
import { widget } from '@widgets/widget-name';

// ❌ Нарушение правила
import { something } from '../pages/some-page'; // cross-import между слайсами одного уровня
```

### Алиасы (tsconfig.json)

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

## Правила сохранения файлов

### 1. Новый UI компонент (используется на нескольких страницах)
→ `src/ui/widgets/[component-name]/`

### 2. Новый UI компонент (специфичен для одной страницы)
→ `src/ui/features/[page-name]/ui/`

### 3. Новая фича (действие пользователя)
→ `src/ui/features/[feature-name]/`
   - `model/` — модели данных
   - `ui/` — UI компоненты
   - `lib/` — утилиты

### 4. Новая сущность (доменная модель)
→ `src/main/entities/[entity-name]/`
   - `index.ts` — экспорты
   - `[EntityName]Repository.ts` — репозиторий

### 5. Общая инфраструктура / UI-кит / утилиты
→ `src/shared/lib/`

### 6. Типы данных
→ `src/shared/types/`

### 7. База данных
→ `src/shared/db/`

### 8. Если используется только одной страницей (FSD v2.1)
→ В слайс этой страницы: `src/ui/features/[page-name]/`

## Ключевые файлы проекта

| Файл | Путь | Назначение |
|------|------|------------|
| `package.json` | `D:\source\slk-utils-electron\package.json` | Зависимости, скрипты, алиасы |
| `README.md` | `D:\source\slk-utils-electron\README.md` | Описание проекта |
| `tsconfig.json` | `D:\source\slk-utils-electron\tsconfig.json` | Настройки TypeScript, алиасы |
| `vite.main.config.ts` | `D:\source\slk-utils-electron\vite.main.config.ts` | Vite конфиг для main процесс |
| `vite.preload.config.ts` | `D:\source\slk-utils-electron\vite.preload.config.ts` | Vite конфиг для preload |
| `vite.renderer.config.ts` | `D:\source\slk-utils-electron\vite.renderer.config.ts` | Vite конфиг для renderer |
| `forge.config.ts` | `D:\source\slk-utils-electron\forge.config.ts` | Electron Forge конфиг |

## Скрипты

```bash
npm run db:init          # Инициализация БД
npm run db:migrate       # Миграция БД (бан-авторов)
npm run start            # Запуск разработки
npm run package          # Сборка для Linux/Windows/macOS
npm run make             # Создание installer (Windows)
npm run publish          # Публикация на GitHub Releases
npm run lint             # Проверка кода ESLint
```

## Особенности архитектуры

- **Electron Forge** — инструмент сборки
- **IPC-каналы** — коммуникация между процессами через `@shared/ipc`
- **MobX** — управление состоянием с реактивными стори
- **React Router** — клиентская навигация
- **Mantine** — UI библиотека с готовыми компонентами
- **@x-нотация** — использование алиасов уровня проекта (`@renderer/*`)

## Вопросы для уточнения

1. **Есть ли специфичные правила именования файлов** внутри слайсов (например, `components` vs `ui`, `models` vs `model`)? → **Нет**, используется стандартная структура FSD.
2. **Используются ли тесты** (jest, vitest, Cypress)? → **Нет**, юнит-тестов нет.
3. **Есть ли документация по API** или внешним сервисам (Reddit, Telegram, Ollama)? → **Из интернета** (официальная документация: snoowrap, telegraf, ollama).
4. **Требуется ли соблюдение определённого стиля кода** (Prettier конфиг, ESLint правила)? → **ESLint правила** (конфигурация в `.eslintrc.json`).
5. **Есть ли требования к обработке ошибок** и логированию в разных процессах? → Требует уточнения.

---

*Файл создан: AI-ассистент*
*Последнее обновление: текущее время*